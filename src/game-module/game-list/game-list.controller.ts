import {
  Controller,
  Get,
  Res,
  Query,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { GameListService } from './game-list.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';
import { payloadType } from './types';

@Controller('game-list')
export class GameListController {
  constructor(private readonly gameListService: GameListService) {}
  @Role({
    allow: [RoleEnum.USER],
  })
  @Get()
  async getAllGames(@Res() res: Response, @Query() payload: payloadType) {
    try {
      const response = await this.gameListService.getAllGames(payload);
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
