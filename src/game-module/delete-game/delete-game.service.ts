import { Injectable } from '@nestjs/common';
import { DeleteGameRequest } from './types';
import { CommandBus } from '@nestjs/cqrs';
import { DeleteGameCommandImpl } from './command/impl';

@Injectable()
export class DeleteGameService {
  constructor(private readonly commandBus: CommandBus) {}
  deleteGame(payload: DeleteGameRequest) {
    return this.commandBus.execute(new DeleteGameCommandImpl(payload));
  }
}
