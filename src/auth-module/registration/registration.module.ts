import { DynamicModule, Module } from '@nestjs/common';
import { RegistrationService } from './registration.service';
import { RegistrationController } from './registration.controller';
import {
  CommonModule,
  CommonService,
  FirebaseConfigService,
} from '@oneup/common';
import { commandHandler } from './command/handler';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [CqrsModule],
  controllers: [RegistrationController],
  providers: [RegistrationService, ...commandHandler, FirebaseConfigService],
})
export class RootRegistrationModule {}

export class RegistrationModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootRegistrationModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
