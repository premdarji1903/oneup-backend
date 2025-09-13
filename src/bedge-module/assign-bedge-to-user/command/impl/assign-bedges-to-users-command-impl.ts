import { ICommand } from '@nestjs/cqrs';
import { AssignBedgesToUserRequest } from '../../types';

export class AssignBedgedToUserCommandImpl implements ICommand {
  constructor(readonly payload: AssignBedgesToUserRequest) {}
}
