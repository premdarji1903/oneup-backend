import {
  Controller,
  Body,
  Patch,
  Param,
  Res,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { AddEventSettingsService } from './add-event-settings.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';
import { AddEventSettingsRequestDto } from './dto/add-event-setting-request.dto';

@Controller('add-event-settings')
export class AddEventSettingsController {
  constructor(
    private readonly addEventSettingsService: AddEventSettingsService,
  ) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() addEventSettingsRequestDto: AddEventSettingsRequestDto,
    @Res() res: Response,
  ) {
    try {
      const response = await this.addEventSettingsService.addEventSettings({
        id,
        ...addEventSettingsRequestDto,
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
