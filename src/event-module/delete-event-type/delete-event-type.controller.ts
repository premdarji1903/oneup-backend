import {
  Controller,
  Patch,
  Param,
  Res,
  Logger,
  HttpStatus,
} from '@nestjs/common';
import { DeleteEventTypeService } from './delete-event-type.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('delete-event-type')
export class DeleteEventTypeController {
  constructor(
    private readonly deleteEventTypeService: DeleteEventTypeService,
  ) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Patch(':id')
  async deleteGame(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.deleteEventTypeService.deleteEventType({
        id,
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
