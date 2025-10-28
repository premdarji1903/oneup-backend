import { IQuery } from '@nestjs/cqrs';
import { GetUserDashboardType } from '../../types';

export class GetUserDashboardQueryImpl implements IQuery {
  constructor(readonly payload: GetUserDashboardType) {}
}
