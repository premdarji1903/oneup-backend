import {
  Controller,
  Get,
  HttpStatus,
  Logger,
  Param,
  Res,
} from '@nestjs/common';
import { GetEventStatusCountService } from './get-event-status-count.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('get-event-status-count')
export class GetEventStatusCountController {
  constructor(
    private readonly getEventStatusCountService: GetEventStatusCountService,
  ) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Get(':id')
  async getEventStatusById(@Param('id') id: string, @Res() res: Response) {
    try {
      const response =
        await this.getEventStatusCountService.getEventStatusById(id);
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
