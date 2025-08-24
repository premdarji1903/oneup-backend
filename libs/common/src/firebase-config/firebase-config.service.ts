import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class FirebaseConfigService {
  readonly firebase?: admin.firestore.Firestore;
  collection: admin.firestore.CollectionReference<
    admin.firestore.DocumentData,
    admin.firestore.DocumentData
  >;
  getCollection: (collectionName: string) => void;

  constructor(private configService?: ConfigService) {
    if (!admin.apps.length) {
      admin
        .initializeApp({
          credential: admin.credential.cert({
            projectId: this.configService.get('FIREBASE_PROJECT_ID'),
            clientEmail: this.configService.get('FIREBASE_CLIENT_EMAIL'),
            privateKey: this.configService
              .get<string>('FIREBASE_PRIVATE_KEY')
              ?.replace(/\\n/g, '\n'),
          }),
        })
        ?.firestore();
    }
    this.firebase = admin.firestore();

    this.getCollection = (collectionName: string) => {
      this.collection = this.firebase.collection(collectionName);
    };
  }

  async create(data: any) {
    const docRef = await this.collection.add(data);
    return { id: docRef.id };
  }

  async get(id: string) {
    const doc = await this.collection.doc(id).get();
    if (!doc.exists) {
      return null;
    }
    return { id: doc.id, ...doc.data() };
  }

  async update(id: string, data: any) {
    await this.collection.doc(id).update(data);
    return { id, ...data };
  }

  async delete(id: string) {
    await this.collection.doc(id).delete();
    return { id };
  }

  async getAllData() {
    const snapshot = await this.collection.get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }

  async getFirebaseCollection() {
    return this.collection;
  }
}
