import {
  Controller,
  Patch,
  Param,
  Res,
  Logger,
  HttpStatus,
} from '@nestjs/common';
import { DeleteAddService } from './delete-add.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('delete-add')
export class DeleteAddController {
  constructor(private readonly deleteAddService: DeleteAddService) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Patch(':id')
  async deleteGame(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.deleteAddService.deleteAdd({
        id,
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
