import {
  Controller,
  Get,
  Res,
  Query,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { BedgeListService } from './bedge-list.service';
import { Role, RoleEnum } from '@oneup/common';
import { payloadType } from './types';
import { Response } from 'express';

@Controller('bedge-list')
export class BedgeListController {
  constructor(private readonly BedgeListService: BedgeListService) {}
  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Get()
  async getAllBedges(@Res() res: Response, @Query() payload: payloadType) {
    try {
      const response = await this.BedgeListService.getAllBedges(payload);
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
