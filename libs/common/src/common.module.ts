import { DynamicModule, Module } from '@nestjs/common';
import { FirebaseConfigModule } from './firebase-config/firebase-config.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { FirebaseConfigService } from './firebase-config/firebase-config.service';
import { CommonService } from './common.service';
import { EmailConfigurationModule } from './email-configuration/email-configuration.module';
import { EmailConfigurationService } from './email-configuration/email-configuration.service';
@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  providers: [CommonService, ConfigService],
  exports: [CommonService],
})
export class RootCommonModule {}

export class CommonModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootCommonModule,
      imports: [
        FirebaseConfigModule.forRootAsync(),
        EmailConfigurationModule.forRootAsync(),
      ],
      providers: [FirebaseConfigService, EmailConfigurationService],
      exports: [FirebaseConfigService, EmailConfigurationService],
    };
  }
}
