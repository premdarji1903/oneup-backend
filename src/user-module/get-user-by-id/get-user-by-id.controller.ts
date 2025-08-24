import {
  Controller,
  Get,
  HttpStatus,
  Logger,
  Param,
  Res,
} from '@nestjs/common';
import { GetUserByIdService } from './get-user-by-id.service';
import { Response } from 'express';
import { Role, RoleEnum } from '@oneup/common';

@Controller('get-user-by-id')
export class GetUserByIdController {
  constructor(private readonly getUserByIdService: GetUserByIdService) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Get(':id')
  async getUserById(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.getUserByIdService.getUserByid(id);
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
