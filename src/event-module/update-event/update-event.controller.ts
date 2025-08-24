import {
  Controller,
  Body,
  Patch,
  Param,
  Res,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { UpdateEventService } from './update-event.service';
import { UpdateEventRequestDto } from './dto/update-event-request.dto';

@Controller('update-event')
export class UpdateEventController {
  constructor(private readonly updateEventService: UpdateEventService) {}

  @Patch(':id')
  async update(
    @Param('id') eventId: string,
    @Body() updateUpdateEventDto: UpdateEventRequestDto,
    @Res() res: Response,
  ) {
    try {
      const response = await this.updateEventService.update({
        eventId,
        ...updateUpdateEventDto,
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
