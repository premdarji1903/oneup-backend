import {
  Controller,
  Post,
  Body,
  Res,
  Logger,
  HttpStatus,
} from '@nestjs/common';
import { CreateBedgeService } from './create-bedge.service';
import { Response } from 'express';
import { CreateBedgeRequestDto } from './dto/create-bedge-request.dto';
import { Role, RoleEnum } from '@oneup/common';

@Controller('create-bedge')
export class CreateBedgeController {
  constructor(private readonly createBedgeService: CreateBedgeService) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Post()
  async create(
    @Body() createCreateBedgeDto: CreateBedgeRequestDto,
    @Res() res: Response,
  ) {
    try {
      const response =
        await this.createBedgeService.createBedge(createCreateBedgeDto);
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
