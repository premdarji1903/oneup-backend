import {
  Controller,
  Body,
  Patch,
  Param,
  Res,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { UpdateBedgeService } from './update-bedge.service';
import { UpdateBedgeRequestDto } from './dto/update-bedge-request.dto';
import { Response } from 'express';

@Controller('update-bedge')
export class UpdateBedgeController {
  constructor(private readonly updateBedgeService: UpdateBedgeService) {}

  @Patch(':id')
  async update(
    @Param('id') bedgeId: string,
    @Body() updateUpdateBedgeDto: UpdateBedgeRequestDto,
    @Res() res: Response,
  ) {
    try {
      const response = await this.updateBedgeService.update({
        bedgeId,
        ...updateUpdateBedgeDto,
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
