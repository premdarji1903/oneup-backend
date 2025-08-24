import { Injectable } from '@nestjs/common';
import { updateEvents } from './types';
import { CommandBus } from '@nestjs/cqrs';
import { UpdateEventCommandImpl } from './command/impl';

@Injectable()
export class UpdateEventService {
  constructor(private readonly commandBus: CommandBus) {}
  update(updateUpdateEventDto: updateEvents) {
    return this.commandBus.execute(
      new UpdateEventCommandImpl(updateUpdateEventDto),
    );
  }
}
