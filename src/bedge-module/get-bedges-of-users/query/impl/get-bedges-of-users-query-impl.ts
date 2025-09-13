import { IQuery } from '@nestjs/cqrs';
import { GetBedgesofUserRequest } from '../../types';

export class GetBedgesOfUsersQueryImpl implements IQuery {
  constructor(readonly payload: GetBedgesofUserRequest) {}
}
