import { DynamicModule, Module } from '@nestjs/common';
import { OtpVerifyService } from './otp-verify.service';
import { OtpVerifyController } from './otp-verify.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { commandHandler } from './command/handler';
import { CqrsModule } from '@nestjs/cqrs';
import { SendPalyerIdToEmail } from './send-player-id.service';

@Module({
  imports: [CqrsModule],
  controllers: [OtpVerifyController],
  providers: [OtpVerifyService, ...commandHandler, SendPalyerIdToEmail],
})
export class RootOtpVerifyModule {}

export class OtpVerifyModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootOtpVerifyModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
