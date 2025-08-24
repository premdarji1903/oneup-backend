import {
  Controller,
  Get,
  HttpStatus,
  Logger,
  Param,
  Res,
} from '@nestjs/common';
import { EventTypeByIdService } from './event-type-by-id.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('event-type-by-id')
export class EventTypeByIdController {
  constructor(private readonly eventTypeByIdService: EventTypeByIdService) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.eventTypeByIdService.getEventTypebyid({ id });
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
