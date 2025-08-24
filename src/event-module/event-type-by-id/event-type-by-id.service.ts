import { Injectable } from '@nestjs/common';
import { GetEventTypeByIdQueryImpl } from './query/impl';
import { getEventTypeByIdTypes } from './types';
import { QueryBus } from '@nestjs/cqrs';

@Injectable()
export class EventTypeByIdService {
  constructor(private readonly querybus: QueryBus) {}
  getEventTypebyid(payload: getEventTypeByIdTypes) {
    return this.querybus.execute(new GetEventTypeByIdQueryImpl(payload));
  }
}
