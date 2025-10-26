import { Injectable } from '@nestjs/common';
import { getAddByIdTypes } from './types';
import { QueryBus } from '@nestjs/cqrs';
import { GetAddByIdQueryImpl } from './query/impl';

@Injectable()
export class GetAddByIdService {
  constructor(private readonly querybus: QueryBus) {}
  getAddbyid(payload: getAddByIdTypes) {
    return this.querybus.execute(new GetAddByIdQueryImpl(payload));
  }
}
