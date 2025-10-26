import { Injectable } from '@nestjs/common';
import { payloadType } from './types';
import { AddListQueryImpl } from './query/impl';
import { QueryBus } from '@nestjs/cqrs';

@Injectable()
export class AddListService {
  constructor(private readonly queryBus: QueryBus) {}
  async getAllAdds(payload: payloadType) {
    return this.queryBus.execute(new AddListQueryImpl(payload));
  }
}
