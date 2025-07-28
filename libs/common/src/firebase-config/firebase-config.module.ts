import { DynamicModule, Module } from '@nestjs/common';
import { FirebaseConfigService } from './firebase-config.service';

@Module({
  providers: [FirebaseConfigService],
  exports: [FirebaseConfigService]
})
export class RootFirebaseConfigModule { }

export class FirebaseConfigModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootFirebaseConfigModule,
    }
  }
}

