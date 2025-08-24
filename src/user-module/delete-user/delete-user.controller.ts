import {
  Controller,
  Body,
  Patch,
  Param,
  Res,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { DeleteUserService } from './delete-user.service';
import { Role, RoleEnum } from '@oneup/common';
import { DeleteUserRequestDTO } from './dto';
import { Response } from 'express';

@Controller('delete-user')
export class DeleteUserController {
  constructor(private readonly deleteUserService: DeleteUserService) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Patch(':id')
  async update(@Param() payload: DeleteUserRequestDTO, @Res() res: Response) {
    try {
      const response = await this.deleteUserService.deleteUser(payload);
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
