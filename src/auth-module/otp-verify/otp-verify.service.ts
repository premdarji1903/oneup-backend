import { Injectable } from '@nestjs/common';
import { OtpVerifyRequestDTO } from './dto/otp-verify.dto';
import { CommandBus } from '@nestjs/cqrs';
import { OtpVerifyCommandImpl } from './command/impl';

@Injectable()
export class OtpVerifyService {
  constructor(private commandBus: CommandBus) {}
  async otpVerify(otpVerifyPayload: OtpVerifyRequestDTO) {
    return this.commandBus.execute(new OtpVerifyCommandImpl(otpVerifyPayload));
  }
}
