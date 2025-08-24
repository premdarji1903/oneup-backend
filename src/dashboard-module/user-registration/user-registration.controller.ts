import {
  Controller,
  Post,
  Body,
  Req,
  Res,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { UserRegistrationService } from './user-registration.service';
import { UserRegistrationDto } from './dto/user-registration-request.dto';
import { Role, RoleEnum } from '@oneup/common';
import { Request, Response } from 'express';

@Controller('user-registration')
export class UserRegistrationController {
  constructor(
    private readonly userRegistrationService: UserRegistrationService,
  ) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Post()
  async userRegistration(
    @Body() createUserRegistrationDto: UserRegistrationDto,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    try {
      const response = await this.userRegistrationService.getEventsByStatus({
        ...createUserRegistrationDto,
        request: req,
      });
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
