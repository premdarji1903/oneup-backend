import {
  Controller,
  Post,
  Body,
  Res,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { LogoutService } from './logout.service';
import { LogOutRequestDTO } from './dto/logout-request-dto';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('logout')
export class LogoutController {
  constructor(private readonly logoutService: LogoutService) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Post()
  async logout(@Body() payload: LogOutRequestDTO, @Res() res: Response) {
    try {
      const response = await this.logoutService.logout(payload);
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
