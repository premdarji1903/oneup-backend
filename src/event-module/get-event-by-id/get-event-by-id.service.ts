import { Injectable } from '@nestjs/common';
import { getEventByIdTypes } from './types';
import { QueryBus } from '@nestjs/cqrs';
import { GetEventByIdQueryImpl } from './query/impl';

@Injectable()
export class GetEventByIdService {
  constructor(private readonly querybus: QueryBus) {}
  getEventbyid(payload: getEventByIdTypes) {
    return this.querybus.execute(new GetEventByIdQueryImpl(payload));
  }
}
