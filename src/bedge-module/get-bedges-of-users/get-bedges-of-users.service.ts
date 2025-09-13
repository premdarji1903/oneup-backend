import { Injectable } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { GetBedgesofUserRequest } from './types';
import { GetBedgesOfUsersQueryImpl } from './query/impl';

@Injectable()
export class GetBedgesOfUsersService {
  constructor(private readonly queryBbus: QueryBus) {}
  getBedgesOfUsers(payload: GetBedgesofUserRequest) {
    return this.queryBbus.execute(new GetBedgesOfUsersQueryImpl(payload));
  }
}
