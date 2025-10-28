import { Injectable } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { Request } from 'express';
import { GetUserDashboardQueryImpl } from './query/impl';

@Injectable()
export class GetUserDashboardService {
  constructor(private readonly queryBus: QueryBus) {}
  getUserDashboard(request: Request) {
    return this.queryBus.execute(new GetUserDashboardQueryImpl({ request }));
  }
}
