import {
  Controller,
  Get,
  HttpStatus,
  Logger,
  Param,
  Res,
} from '@nestjs/common';
import { GetBedgesOfUsersService } from './get-bedges-of-users.service';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('get-bedges-of-users')
export class GetBedgesOfUsersController {
  constructor(
    private readonly getBedgesOfUsersService: GetBedgesOfUsersService,
  ) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Get(':id')
  async findAll(@Param('id') id: string, @Res() res: Response) {
    try {
      const response = await this.getBedgesOfUsersService.getBedgesOfUsers({
        userId: id,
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
