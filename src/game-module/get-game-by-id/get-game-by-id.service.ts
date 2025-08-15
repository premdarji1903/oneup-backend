import { Injectable } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { GetGameByIdQueryImpl } from './query/impl';
import { getGameByIdTypes } from './types';

@Injectable()
export class GetGameByIdService {
  constructor(private readonly querybus: QueryBus) { }
  getGamebyid(payload: getGameByIdTypes) {
    return this.querybus.execute(new GetGameByIdQueryImpl(payload))
  }
}
