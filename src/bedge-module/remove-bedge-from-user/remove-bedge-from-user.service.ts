import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { RemoveBedgeFromUserRequest } from './types';
import { RemoveBedgeFromUserCommandImpl } from './command/impl';

@Injectable()
export class RemoveBedgeFromUserService {
  constructor(private readonly commandBus: CommandBus) {}
  removeBedgeFromUser(payload: RemoveBedgeFromUserRequest) {
    return this.commandBus.execute(new RemoveBedgeFromUserCommandImpl(payload));
  }
}
