import { Controller, Get, HttpStatus, Logger, Req, Res } from '@nestjs/common';
import { GetUserDashboardService } from './get-user-dashboard.service';
import { Role, RoleEnum } from '@oneup/common';
import { Request, Response } from 'express';

@Controller('get-user-dashboard')
export class GetUserDashboardController {
  constructor(
    private readonly getUserDashboardService: GetUserDashboardService,
  ) {}
  @Role({
    allow: [RoleEnum.USER],
  })
  @Get()
  async findOne(@Res() res: Response, @Req() req: Request) {
    try {
      const response = await this.getUserDashboardService.getUserDashboard(req);
      return res.status(HttpStatus.OK).json(response);
    } catch (err) {
      Logger.error('Server Error --->', err?.message);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: [err], message: 'Server Error' });
    }
  }
}
