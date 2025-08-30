import { DynamicModule, Module } from '@nestjs/common';
import { ForgotPasswordService } from './forgot-password.service';
import { ForgotPasswordController } from './forgot-password.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [ForgotPasswordController],
  providers: [ForgotPasswordService, ...commandHandler],
})
export class RootForgotPasswordModule {}

export class ForgotPasswordModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootForgotPasswordModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
