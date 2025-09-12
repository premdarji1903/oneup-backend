import { Injectable } from '@nestjs/common';
import { getBedgeByIdTypes } from './types';
import { QueryBus } from '@nestjs/cqrs';
import { GetBedgeByIdQueryImpl } from './query/impl';

@Injectable()
export class GetBedgeByIdService {
  constructor(private readonly querybus: QueryBus) {}
  getBedgebyid(payload: getBedgeByIdTypes) {
    return this.querybus.execute(new GetBedgeByIdQueryImpl(payload));
  }
}
