import { Controller, Get, HttpStatus, Logger, Req, Res } from '@nestjs/common';
import { GetUserEventsService } from './get-user-events.service';
import { Role, RoleEnum } from '@oneup/common';
import { Request, Response } from 'express';

@Controller('get-user-events')
export class GetUserEventsController {
  constructor(private readonly getUserEventsService: GetUserEventsService) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Get()
  async findAll(@Res() res: Response, @Req() req: Request) {
    try {
      const response = await this.getUserEventsService.getUserEvents({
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
