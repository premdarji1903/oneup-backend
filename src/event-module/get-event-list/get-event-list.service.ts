import { Injectable } from '@nestjs/common';
import { payloadType } from './types';
import { EventListQueryImpl } from './query/impl';
import { QueryBus } from '@nestjs/cqrs';

@Injectable()
export class EventListService {
  constructor(private readonly queryBus: QueryBus) { }
  async getAllEvents(payload: payloadType) {
    return this.queryBus.execute(new EventListQueryImpl(payload))
  }
}
