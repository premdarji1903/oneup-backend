import { Injectable } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { GetUserEventsQueryImpl } from './query/impl';
import { GetUserRequestType } from './types';

@Injectable()
export class GetUserEventsService {
  constructor(private readonly queryBus: QueryBus) {}
  getUserEvents(payload: GetUserRequestType) {
    return this.queryBus.execute(new GetUserEventsQueryImpl(payload));
  }
}
