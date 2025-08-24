import { Injectable } from '@nestjs/common';
import { updateUserTypes } from './types';
import { CommandBus } from '@nestjs/cqrs';
import { UpdateUserCommandImpl } from './command/impl';

@Injectable()
export class UpdateUserService {
  constructor(private readonly commandBus: CommandBus) {}
  async updateUser(updateUserPayload: updateUserTypes) {
    return this.commandBus.execute(
      new UpdateUserCommandImpl(updateUserPayload),
    );
  }
}
