import { ICommand } from '@nestjs/cqrs';
import { ActiveBedgeRequestType } from '../../types';

export class ActiveBedgeCommandImpl implements ICommand {
  constructor(readonly payload: ActiveBedgeRequestType) {}
}
