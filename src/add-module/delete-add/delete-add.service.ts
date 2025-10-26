import { Injectable } from '@nestjs/common';
import { DeleteAddRequest } from './types';
import { DeleteAddCommandImpl } from './command/impl';
import { CommandBus } from '@nestjs/cqrs';

@Injectable()
export class DeleteAddService {
  constructor(private readonly commandBus: CommandBus) {}
  deleteAdd(payload: DeleteAddRequest) {
    return this.commandBus.execute(new DeleteAddCommandImpl(payload));
  }
}
