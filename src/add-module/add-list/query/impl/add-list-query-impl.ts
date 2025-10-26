import { IQuery } from '@nestjs/cqrs';
import { payloadType } from '../../types';

export class AddListQueryImpl implements IQuery {
  constructor(readonly payload: payloadType) {}
}
