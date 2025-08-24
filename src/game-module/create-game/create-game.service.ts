import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { createGameType } from './types';
import { CreateGameCommandImpl } from './command/impl';

@Injectable()
export class CreateGameService {
  constructor(private readonly commandBus: CommandBus) {}
  async createGameService(payload: createGameType) {
    return this.commandBus.execute(new CreateGameCommandImpl(payload));
  }
}
