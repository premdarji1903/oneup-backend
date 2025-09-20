import { ICommand } from '@nestjs/cqrs';
import { RemoveBedgeFromUserRequest } from '../../types';

export class RemoveBedgeFromUserCommandImpl implements ICommand {
  constructor(readonly payload: RemoveBedgeFromUserRequest) {}
}
