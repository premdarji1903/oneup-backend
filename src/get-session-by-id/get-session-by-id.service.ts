import { Injectable } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { GetSessionByIdQueryImpl } from './query/impl';
@Injectable()
export class GetSessionByIdService {
  constructor(private readonly queryBus: QueryBus) { }
  async getSessionByid(id: string) {
    return this.queryBus.execute(new GetSessionByIdQueryImpl({ id }))
  }
}
