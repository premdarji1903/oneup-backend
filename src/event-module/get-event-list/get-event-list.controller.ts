import {
  Controller,
  Get,
  Res,
  Query,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Role, RoleEnum } from '@oneup/common';
import { payloadType } from './types';
import { Response } from 'express';
import { EventListService } from './get-event-list.service';

@Controller('event-list')
export class EventListController {
  constructor(private readonly eventListService: EventListService) {}
  @Role({
    allow: [RoleEnum.USER],
  })
  @Get()
  async getAllEvents(@Res() res: Response, @Query() payload: payloadType) {
    try {
      const response = await this.eventListService.getAllEvents(payload);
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
