import { ICommand } from '@nestjs/cqrs';
import { DeleteAddRequest } from '../../types';

export class DeleteAddCommandImpl implements ICommand {
  constructor(readonly payload: DeleteAddRequest) {}
}
