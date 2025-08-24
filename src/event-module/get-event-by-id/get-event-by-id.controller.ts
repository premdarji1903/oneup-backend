import {
  Controller,
  Get,
  Param,
  Res,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { GetEventByIdService } from './get-event-by-id.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('get-event-by-id')
export class GetEventByIdController {
  constructor(private readonly getEventByIdService: GetEventByIdService) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.getEventByIdService.getEventbyid({ id });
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
