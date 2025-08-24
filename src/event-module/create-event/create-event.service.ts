import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { CreateEvent } from './types';
import { CreateEventCommandImpl } from './command/impl';

@Injectable()
export class CreateEventService {
  constructor(private readonly commandBus: CommandBus) {}
  createEvent(createCreateEventDto: CreateEvent) {
    return this.commandBus.execute(
      new CreateEventCommandImpl(createCreateEventDto),
    );
  }
}
