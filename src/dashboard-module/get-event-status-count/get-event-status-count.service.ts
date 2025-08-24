import { Injectable } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { GetEventStatusCountQueryImpl } from './query/impl';

@Injectable()
export class GetEventStatusCountService {
  constructor(private readonly queryBus: QueryBus) {}
  getEventStatusById(eventTypeId: string) {
    return this.queryBus.execute(
      new GetEventStatusCountQueryImpl({ eventTypeId }),
    );
  }
}
