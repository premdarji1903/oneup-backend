import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Res,
  Logger,
} from '@nestjs/common';
import { CreateEventService } from './create-event.service';
import { CreateEventRequestDto } from './dto/create-event.-request.dto';
import { Response } from 'express';
import { Role, RoleEnum } from '@oneup/common';

@Controller('create-event')
export class CreateEventController {
  constructor(private readonly createEventService: CreateEventService) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Post()
  async create(
    @Body() createEventDto: CreateEventRequestDto,
    @Res() res: Response,
  ) {
    try {
      const response =
        await this.createEventService.createEvent(createEventDto);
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
