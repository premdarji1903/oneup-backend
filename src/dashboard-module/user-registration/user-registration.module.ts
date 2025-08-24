import { DynamicModule, Module } from '@nestjs/common';
import { UserRegistrationService } from './user-registration.service';
import { UserRegistrationController } from './user-registration.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [UserRegistrationController],
  providers: [UserRegistrationService, ...commandHandler],
})
export class RootUserRegistrationModule {}

export class UserRegistrationModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootUserRegistrationModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
