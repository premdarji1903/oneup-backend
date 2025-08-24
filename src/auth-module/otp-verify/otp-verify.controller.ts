import {
  Controller,
  Post,
  Body,
  Res,
  Logger,
  HttpStatus,
} from '@nestjs/common';
import { OtpVerifyService } from './otp-verify.service';
import { OtpVerifyRequestDTO } from './dto/otp-verify.dto';
import { Response } from 'express';

@Controller('otp-verify')
export class OtpVerifyController {
  constructor(private readonly otpVerifyService: OtpVerifyService) {}

  @Post()
  async create(
    @Body() otpVerifyRequest: OtpVerifyRequestDTO,
    @Res() res: Response,
  ) {
    try {
      const response = await this.otpVerifyService.otpVerify(otpVerifyRequest);
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
