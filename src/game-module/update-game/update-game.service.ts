import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { updateGameTypes } from './types';
import { UpdateGameCommandImpl } from './command/impl';

@Injectable()
export class UpdateGameService {
  constructor(private readonly commandBus: CommandBus) {}
  async updateGame(updateUserPayload: updateGameTypes) {
    return this.commandBus.execute(
      new UpdateGameCommandImpl(updateUserPayload),
    );
  }
}
