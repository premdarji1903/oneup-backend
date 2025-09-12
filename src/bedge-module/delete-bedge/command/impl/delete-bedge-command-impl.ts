import { ICommand } from '@nestjs/cqrs';
import { DeleteBedgeRequest } from '../../types';

export class DeleteBedgeCommandImpl implements ICommand {
  constructor(readonly payload: DeleteBedgeRequest) {}
}
