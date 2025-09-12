import { ICommand } from '@nestjs/cqrs';
import { updateBedges } from '../../types';

export class UpdateBedgeCommandImpl implements ICommand {
  constructor(readonly payload: updateBedges) {}
}
