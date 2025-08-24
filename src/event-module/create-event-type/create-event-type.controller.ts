import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Res,
  Logger,
} from '@nestjs/common';
import { CreateEventTypeService } from './create-event-type.service';
import { CreateEventTypeRequestDto } from './dto/create-event-type-request.dto';
import { Response } from 'express';
import { Role, RoleEnum } from '@oneup/common';

@Controller('create-event-type')
export class CreateEventTypeController {
  constructor(
    private readonly createEventTypeService: CreateEventTypeService,
  ) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Post()
  async create(
    @Body() createCreateEventTypeDto: CreateEventTypeRequestDto,
    @Res() res: Response,
  ) {
    try {
      const response = await this.createEventTypeService.createEventType(
        createCreateEventTypeDto,
      );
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
