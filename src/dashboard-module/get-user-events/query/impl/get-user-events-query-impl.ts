import { IQuery } from '@nestjs/cqrs';
import { GetUserRequestType } from '../../types';

export class GetUserEventsQueryImpl implements IQuery {
  constructor(readonly payload: GetUserRequestType) {}
}
