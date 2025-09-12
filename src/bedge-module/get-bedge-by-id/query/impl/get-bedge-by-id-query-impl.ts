import { IQuery } from '@nestjs/cqrs';
import { getBedgeByIdTypes } from '../../types';

export class GetBedgeByIdQueryImpl implements IQuery {
  constructor(readonly payload: getBedgeByIdTypes) {}
}
