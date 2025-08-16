import { Injectable } from '@nestjs/common';
import { payloadType } from './types';
import { EventTypeListQueryImpl } from './query/impl';
import { QueryBus } from '@nestjs/cqrs';

@Injectable()
export class EventTypeListService {
  constructor(private readonly queryBus: QueryBus) { }
  async getAllEventTypes(payload: payloadType) {
    return this.queryBus.execute(new EventTypeListQueryImpl(payload))
  }
}
