import { Injectable } from '@nestjs/common';
import { DeleteEventRequest } from './types';
import { DeleteEventCommandImpl } from './command/impl';
import { CommandBus } from '@nestjs/cqrs';

@Injectable()
export class DeleteEventService {
  constructor(private readonly commandBus: CommandBus) {}
  deleteEvent(payload: DeleteEventRequest) {
    return this.commandBus.execute(new DeleteEventCommandImpl(payload));
  }
}
