import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Res,
  Logger,
} from '@nestjs/common';
import { VerifyTokenService } from './verify-token.service';
import { VerifyTokenRequestDTO } from './dto/verify-token.dto';
import { Response } from 'express';

@Controller('verify-token')
export class VerifyTokenController {
  constructor(private readonly verifyTokenService: VerifyTokenService) {}

  @Post()
  async create(
    @Body() verifyTokenRequest: VerifyTokenRequestDTO,
    @Res() res: Response,
  ) {
    try {
      const response =
        await this.verifyTokenService.verifyToken(verifyTokenRequest);
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
