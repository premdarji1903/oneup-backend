import { IQuery } from '@nestjs/cqrs';
import { getAddByIdTypes } from '../../types';

export class GetAddByIdQueryImpl implements IQuery {
  constructor(readonly payload: getAddByIdTypes) {}
}
