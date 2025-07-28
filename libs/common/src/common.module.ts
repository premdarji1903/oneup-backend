import { DynamicModule, Module } from '@nestjs/common';
import { FirebaseConfigModule } from './firebase-config/firebase-config.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { FirebaseConfigService } from './firebase-config/firebase-config.service';
import { CommonService } from './common.service';
@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  providers: [CommonService, ConfigService],
  exports: [CommonService]
})
export class RootCommonModule { }

export class CommonModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootCommonModule,
      imports: [FirebaseConfigModule.forRootAsync()],
      providers: [FirebaseConfigService],
      exports: [FirebaseConfigService]
    }
  }
}