import {
  Controller,
  Get,
  Param,
  HttpStatus,
  Res,
  Logger,
} from '@nestjs/common';
import { GetGameByIdService } from './get-game-by-id.service';
import { Response } from 'express';
import { Role, RoleEnum } from '@oneup/common';

@Controller('get-game-by-id')
export class GetGameByIdController {
  constructor(private readonly getGameByIdService: GetGameByIdService) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.getGameByIdService.getGamebyid({ id });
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
