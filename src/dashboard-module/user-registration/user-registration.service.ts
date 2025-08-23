import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { UserRegistrationRequest } from './types';
import { UserRegistrationCommandImpl } from './command/impl';

@Injectable()
export class UserRegistrationService {
  constructor(private readonly commandBus: CommandBus) { }
  getEventsByStatus(payload: UserRegistrationRequest) {
    return this.commandBus.execute(new UserRegistrationCommandImpl(payload))
  }
}
