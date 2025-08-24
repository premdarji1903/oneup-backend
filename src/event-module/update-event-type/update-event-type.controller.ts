import {
  Controller,
  Body,
  Patch,
  Param,
  Res,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { UpdateEventTypeService } from './update-event-type.service';
import { UpdateEventTypeRequestDto } from './dto/update-event-type-request.dto';
import { Response } from 'express';

@Controller('update-event-type')
export class UpdateEventTypeController {
  constructor(
    private readonly updateEventTypeService: UpdateEventTypeService,
  ) {}

  @Patch(':id')
  async update(
    @Param('id') eventTypeId: string,
    @Body() updateUpdateEventTypeDto: UpdateEventTypeRequestDto,
    @Res() res: Response,
  ) {
    try {
      const response = await this.updateEventTypeService.update({
        eventTypeId,
        ...updateUpdateEventTypeDto,
      });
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
