import { Injectable } from '@nestjs/common';
import { DeleteUserRequest } from './types';
import { CommandBus } from '@nestjs/cqrs';
import { DeleteUserCommandImpl } from './command/impl';

@Injectable()
export class DeleteUserService {
  constructor(private readonly commandBus: CommandBus) { }
  deleteUser(payload: DeleteUserRequest) {
    return this.commandBus.execute(new DeleteUserCommandImpl(payload))
  }
}
