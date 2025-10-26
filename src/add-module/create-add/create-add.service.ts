import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { CreateAdd } from './types';
import { CreateAddCommandImpl } from './command/impl';

@Injectable()
export class CreateAddService {
  constructor(private readonly commandBus: CommandBus) {}
  CreateAdd(createCreateAddDto: CreateAdd) {
    return this.commandBus.execute(
      new CreateAddCommandImpl(createCreateAddDto),
    );
  }
}
