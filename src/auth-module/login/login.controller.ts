import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Res,
  Logger,
} from '@nestjs/common';
import { LoginService } from './login.service';
import { LoginRequestDTO } from './dto/login-request.dto';
import { Response } from 'express';

@Controller('login')
export class LoginController {
  constructor(private readonly loginService: LoginService) {}

  @Post()
  async login(@Body() createLoginDto: LoginRequestDTO, @Res() res: Response) {
    try {
      const response = await this.loginService.login(createLoginDto);
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
