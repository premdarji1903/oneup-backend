import {
  Controller,
  Body,
  Patch,
  HttpStatus,
  Res,
  Logger,
  Req,
} from '@nestjs/common';
import { ActiveBedgeService } from './active-bedge.service';
import { ActiveBedgeDto } from './dto/active-bedge-request.dto';
import { Request, Response } from 'express';
import { Role, RoleEnum } from '@oneup/common';

@Controller('active-bedge')
export class ActiveBedgeController {
  constructor(private readonly activeBedgeService: ActiveBedgeService) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Patch()
  async update(
    @Body() updateActiveBedgeDto: ActiveBedgeDto,
    @Res() res: Response,
    @Req() req: Request,
  ) {
    try {
      const response = await this.activeBedgeService.update({
        ...updateActiveBedgeDto,
        request: req,
      });
      return res.status(HttpStatus.CREATED).json(response);
    } catch (err) {
      Logger.error('Server error', err?.message);
      res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        errors: [err?.message],
        message: `Server Error`,
      });
    }
  }
}
