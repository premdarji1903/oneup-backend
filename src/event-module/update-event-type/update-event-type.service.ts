import { Injectable } from '@nestjs/common';
import { updateEventTypes } from './types';
import { CommandBus } from '@nestjs/cqrs';
import { UpdateEventTypeCommandImpl } from './command/impl';

@Injectable()
export class UpdateEventTypeService {
  constructor(private readonly commandBus: CommandBus) {}
  update(updateUpdateEventTypeDto: updateEventTypes) {
    return this.commandBus.execute(
      new UpdateEventTypeCommandImpl(updateUpdateEventTypeDto),
    );
  }
}
