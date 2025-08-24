import { Injectable } from '@nestjs/common';
import { DeleteEventTypeRequest } from './types';
import { DeleteEventTypeCommandImpl } from './command/impl';
import { CommandBus } from '@nestjs/cqrs';

@Injectable()
export class DeleteEventTypeService {
  constructor(private readonly commandBus: CommandBus) {}
  deleteEventType(payload: DeleteEventTypeRequest) {
    return this.commandBus.execute(new DeleteEventTypeCommandImpl(payload));
  }
}
