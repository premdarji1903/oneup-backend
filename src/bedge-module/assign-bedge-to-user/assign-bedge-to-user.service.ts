import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { AssignBedgesToUserRequest } from './types';
import { AssignBedgedToUserCommandImpl } from './command/impl';

@Injectable()
export class AssignBedgeToUserService {
  constructor(private readonly commandBus: CommandBus) {}

  async assingBedgedToUsers(payload: AssignBedgesToUserRequest) {
    return this.commandBus.execute(new AssignBedgedToUserCommandImpl(payload));
  }
}
