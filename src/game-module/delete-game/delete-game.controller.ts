import {
  Controller,
  Patch,
  Param,
  HttpStatus,
  Res,
  Logger,
} from '@nestjs/common';
import { DeleteGameService } from './delete-game.service';
import { Response } from 'express';
import { Role, RoleEnum } from '@oneup/common';

@Controller('delete-game')
export class DeleteGameController {
  constructor(private readonly deleteGameService: DeleteGameService) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Patch(':id')
  async deleteGame(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.deleteGameService.deleteGame({ id });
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
