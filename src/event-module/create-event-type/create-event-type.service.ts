import { Injectable } from '@nestjs/common';
import { CreateEventType } from './types';
import { CommandBus } from '@nestjs/cqrs';
import { CreateEventTypeCommandImpl } from './command/impl';

@Injectable()
export class CreateEventTypeService {
  constructor(private readonly commandBus: CommandBus) {}
  createEventType(createCreateEventTypeDto: CreateEventType) {
    return this.commandBus.execute(
      new CreateEventTypeCommandImpl(createCreateEventTypeDto),
    );
  }
}
