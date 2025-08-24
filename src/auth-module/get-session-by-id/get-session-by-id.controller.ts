import {
  Controller,
  Get,
  HttpStatus,
  Logger,
  Param,
  Res,
} from '@nestjs/common';
import { GetSessionByIdService } from './get-session-by-id.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('get-session-by-id')
export class GetSessionByIdController {
  constructor(private readonly getSessionByIdService: GetSessionByIdService) {}
  @Role({
    allow: [RoleEnum.USER],
  })
  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.getSessionByIdService.getSessionByid(id);
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
