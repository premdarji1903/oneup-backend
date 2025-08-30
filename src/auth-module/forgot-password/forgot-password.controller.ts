import {
  Body,
  Controller,
  HttpStatus,
  Logger,
  Post,
  Res,
} from '@nestjs/common';
import { ForgotPasswordService } from './forgot-password.service';
import { ForgotPasswordRequestDto } from './dto/forgot-password-request.dto';
import { Response } from 'express';

@Controller('forgot-password')
export class ForgotPasswordController {
  constructor(private readonly forgotPasswordService: ForgotPasswordService) {}

  @Post()
  async create(
    @Body() createForgotPasswordDto: ForgotPasswordRequestDto,
    @Res() res: Response,
  ) {
    try {
      const response = await this.forgotPasswordService.forgotPassword(
        createForgotPasswordDto,
      );
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
