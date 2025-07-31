import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin'
import { FirebaseConfigService } from './firebase-config/firebase-config.service';
import { EmailConfigurationService } from './email-configuration/email-configuration.service';

@Injectable()
export class CommonService {
    constructor(private readonly configService?: ConfigService,
        private readonly firebaseConfig?: FirebaseConfigService,
        private readonly emailService?: EmailConfigurationService) { }
    getFireBaseConfig() {
        const firebaseConfig = {
            credential: admin.credential.cert({
                projectId: this.configService.get('FIREBASE_PROJECT_ID'),
                clientEmail: this.configService.get('FIREBASE_CLIENT_EMAIL'),
                privateKey: this.configService.get<string>('FIREBASE_PRIVATE_KEY')?.replace(/\\n/g, '\n'),
            })
        }
        return firebaseConfig
    }
    getFireBaseConfigService(): typeof this.firebaseConfig {
        return this.firebaseConfig
    }
    getEmailService(): typeof this.emailService {
        return this.emailService
    }
}
