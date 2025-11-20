import { Injectable, Logger } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { ConfigService } from '@nestjs/config';
import { collections, RoleEnum } from '../enum';
import { v4 as uuid } from 'uuid';
@Injectable()
export class FirebaseConfigService {
  readonly firebase?: admin.firestore.Firestore;
  collection: admin.firestore.CollectionReference<
    admin.firestore.DocumentData,
    admin.firestore.DocumentData
  >;
  getCollection: (collectionName: string) => void;
  private storage: any;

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

    this.storage = admin.storage();
    this.storage = this.storage.bucket(
      this.configService.get<string>('FIREBASE_BUCKET_NAME'),
    );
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

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async sendNotification({ ...option }: any) {
    try {
      // TODO TO SEND EVENT CREATE NOtification TO the all user

      if (option?.type === collections.EVENT) {
        this.getCollection(collections.USER);
        const getUserFB = await this.getFirebaseCollection();
        let getAllUsers: any = await getUserFB
          .where('isDeleted', '==', false)
          .where('role', '==', RoleEnum.USER)
          .where('isOtpVerified', '==', true)
          .get();

        getAllUsers = getAllUsers?.docs
          ?.map((uData: any) => {
            return { id: uData?.id, ...uData?.data() };
          })
          ?.map((data) => data?.token)
          ?.filter(Boolean);

        if (!getAllUsers?.length) {
          Logger.log('No Token Found ');
          return;
        }
        const message = {
          notification: {
            title: option?.title,
            body: option?.body,
          },
          tokens: getAllUsers,
        };

        admin
          .messaging()
          .sendEachForMulticast(message)
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          .then((response) => {
            Logger.log('Notification Sent To Users', response);
          })
          .catch((err) => {
            Logger.log(
              'Error Occured While Sending Notification To Users -->',
              err?.message,
            );
          });
      }
      //  TODO TO send notficiation of bedge assign to only one selected user
      if (option?.type === collections.BEDGE) {
        this.getCollection(collections.USER);

        const userData: any = await this.get(option?.userId);
        if (userData?.token == '') {
          Logger.log('No Token Found ');
          return;
        }
        const message = {
          notification: {
            title: option?.title,
            body: option?.body,
          },
          token: userData?.token,
        };

        admin
          .messaging()
          .send(message)
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          .then((response) => {
            Logger.log('Notification Sent To Users', response);
          })
          .catch((err) => {
            Logger.log(
              'Error Occured While Sending Notification To Users -->',
              err?.message,
            );
          });
      }
    } catch (err) {
      Logger.error(
        'Error occured inside the sendNotification --->',
        err?.message,
      );
    }
  }

  async uploadImage(
    file: Express.Multer.File,
    folder: string = 'uploads',
  ): Promise<string> {
    const filename = `${folder}/${Date.now()}-${file.originalname}`;
    const uuidToken = uuid();

    const blob = this.storage.file(filename);
    const blobStream = blob.createWriteStream({
      metadata: {
        contentType: file.mimetype,
        metadata: {
          firebaseStorageDownloadTokens: uuidToken,
        },
      },
    });

    return new Promise((resolve, reject) => {
      blobStream.on('error', (err) => reject(err));

      blobStream.on('finish', () => {
        const url = `https://firebasestorage.googleapis.com/v0/b/${this.configService.get<string>('FIREBASE_BUCKET_NAME')}/o/${encodeURIComponent(
          filename,
        )}?alt=media&token=${uuidToken}`;

        resolve(url);
      });

      blobStream.end(file.buffer);
    });
  }

  async deleteFileByUrl(fileUrl: string): Promise<void> {
    try {
      // Extract bucket name
      const bucketMatch = fileUrl.match(/\/b\/([^/]+)\//);
      const bucketName = bucketMatch ? bucketMatch[1] : null;

      if (!bucketName) {
        throw new Error('Invalid file URL: Bucket not found');
      }

      // Extract file path
      const pathMatch = fileUrl.match(/\/o\/(.+)\?alt=media/);
      const filePath = pathMatch ? decodeURIComponent(pathMatch[1]) : null;

      if (!filePath) {
        throw new Error('Invalid file URL: File path not found');
      }

      const file = this.storage.file(filePath);

      await file.delete();

      console.log(`Deleted file: ${filePath} from bucket: ${bucketName}`);
    } catch (error) {
      console.error('Delete Error:', error);
      throw error;
    }
  }
}
