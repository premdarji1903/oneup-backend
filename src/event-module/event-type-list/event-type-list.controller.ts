import {
  Controller,
  Get,
  Res,
  Query,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { EventTypeListService } from './event-type-list.service';
import { Role, RoleEnum } from '@oneup/common';
import { payloadType } from './types';
import { Response } from 'express';

@Controller('event-type-list')
export class EventTypeListController {
  constructor(private readonly eventTypeListService: EventTypeListService) {}
  @Role({
    allow: [RoleEnum.USER],
  })
  @Get()
  async getAllEventTypes(@Res() res: Response, @Query() payload: payloadType) {
    try {
      const response =
        await this.eventTypeListService.getAllEventTypes(payload);
      return res.status(HttpStatus.CREATED).json(response);
    } catch (err) {
      Logger.error('Server error', err?.message);
      res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        data: '',
        errors: [err?.message],
        message: `Server Error`,
      });
    }
  }
}
