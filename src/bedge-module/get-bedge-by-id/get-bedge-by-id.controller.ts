import {
  Controller,
  Get,
  HttpStatus,
  Logger,
  Param,
  Res,
} from '@nestjs/common';
import { GetBedgeByIdService } from './get-bedge-by-id.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('bedge-by-id')
export class GetBedgeByIdController {
  constructor(private readonly BedgeByIdService: GetBedgeByIdService) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.BedgeByIdService.getBedgebyid({ id });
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
