import {
  Controller,
  Post,
  Body,
  Res,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { AssignBedgeToUserService } from './assign-bedge-to-user.service';
import { AssignBedgeToUserRequestDto } from './dto/assign-bedge-to-user.dto';
import { Response } from 'express';
import { Role, RoleEnum } from '@oneup/common';

@Controller('assign-bedge-to-user')
export class AssignBedgeToUserController {
  constructor(
    private readonly assignBedgeToUserService: AssignBedgeToUserService,
  ) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Post()
  async create(
    @Body() createAssignBedgeToUserDto: AssignBedgeToUserRequestDto,
    @Res() res: Response,
  ) {
    try {
      const response = await this.assignBedgeToUserService.assingBedgedToUsers(
        createAssignBedgeToUserDto,
      );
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
