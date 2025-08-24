import { Injectable } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { GetEventsByStatusQueryImpl } from './query/impl';

@Injectable()
export class GetEventsByStatusService {
  constructor(private readonly queryBus: QueryBus) {}
  getEventsByStatus(eventTypeId: string, status: string) {
    return this.queryBus.execute(
      new GetEventsByStatusQueryImpl({ eventTypeId, status }),
    );
  }
}
