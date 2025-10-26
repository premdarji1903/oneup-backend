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
import { AddListService } from './add-list.service';

@Controller('add-list')
export class AddListController {
  constructor(private readonly AddListService: AddListService) {}
  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Get()
  async getAllAdds(@Res() res: Response, @Query() payload: payloadType) {
    try {
      const response = await this.AddListService.getAllAdds(payload);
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
