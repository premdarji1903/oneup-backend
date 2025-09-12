import { ICommand } from '@nestjs/cqrs';
import { CreateBedge } from '../../types';

export class CreateBedgeCommandImpl implements ICommand {
  constructor(readonly payload: CreateBedge) {}
}
