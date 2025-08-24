import {
  Controller,
  Get,
  HttpStatus,
  Logger,
  Param,
  Query,
  Res,
} from '@nestjs/common';
import { GetEventsByStatusService } from './get-events-by-status.service';
import { Response } from 'express';
import { Role, RoleEnum } from '@oneup/common';

@Controller('get-events-by-status')
export class GetEventsByStatusController {
  constructor(
    private readonly getEventsByStatusService: GetEventsByStatusService,
  ) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Query('status') status: string,
    @Res() res: Response,
  ) {
    try {
      const response = await this.getEventsByStatusService.getEventsByStatus(
        id,
        status,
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
