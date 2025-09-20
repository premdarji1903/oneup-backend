import {
  Controller,
  Body,
  Patch,
  HttpStatus,
  Logger,
  Res,
} from '@nestjs/common';
import { RemoveBedgeFromUserService } from './remove-bedge-from-user.service';
import { RemoveBedgeFromUserRequestDto } from './dto/remove-bedge-from-user-requets.dto';
import { Role, RoleEnum } from '@oneup/common';
import { Response } from 'express';

@Controller('remove-bedge-from-user')
export class RemoveBedgeFromUserController {
  constructor(
    private readonly removeBedgeFromUserService: RemoveBedgeFromUserService,
  ) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Patch()
  async update(
    @Body() updateRemoveBedgeFromUserDto: RemoveBedgeFromUserRequestDto,
    @Res() res: Response,
  ) {
    try {
      const response =
        await this.removeBedgeFromUserService.removeBedgeFromUser(
          updateRemoveBedgeFromUserDto,
        );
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
