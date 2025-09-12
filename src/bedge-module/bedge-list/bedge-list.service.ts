import { Injectable } from '@nestjs/common';
import { payloadType } from './types';
import { BedgeListQueryImpl } from './query/impl';
import { QueryBus } from '@nestjs/cqrs';

@Injectable()
export class BedgeListService {
  constructor(private readonly queryBus: QueryBus) {}
  async getAllBedges(payload: payloadType) {
    return this.queryBus.execute(new BedgeListQueryImpl(payload));
  }
}
