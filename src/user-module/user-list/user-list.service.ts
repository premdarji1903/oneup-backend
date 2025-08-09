import { Injectable } from '@nestjs/common';
import { payloadType } from './types';
import { QueryBus } from '@nestjs/cqrs';
import { UserListQueryImpl } from './query/impl';

@Injectable()
export class UserListService {
  constructor(private readonly queryBus: QueryBus) { }
  getAllUserList(payload: payloadType): Promise<any> {
    return this.queryBus.execute(new UserListQueryImpl(payload))
  }
}
