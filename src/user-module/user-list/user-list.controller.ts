import {
  Controller,
  Get,
  HttpStatus,
  Logger,
  Query,
  Res,
} from '@nestjs/common';
import { UserListService } from './user-list.service';
import { payloadType } from './types';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('user-list')
export class UserListController {
  constructor(private readonly userListService: UserListService) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Get()
  async getAllUserList(@Query() payload: payloadType, @Res() res: Response) {
    try {
      const response = await this.userListService.getAllUserList(payload);
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err?.message], message: 'Server Error' });
    }
  }
}
