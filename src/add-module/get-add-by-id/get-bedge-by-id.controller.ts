import {
  Controller,
  Get,
  HttpStatus,
  Logger,
  Param,
  Res,
} from '@nestjs/common';
import { GetAddByIdService } from './get-Add-by-id.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('Add-by-id')
export class GetAddByIdController {
  constructor(private readonly AddByIdService: GetAddByIdService) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.AddByIdService.getAddbyid({ id });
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
