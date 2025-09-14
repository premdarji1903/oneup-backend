import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { ActiveBedgeRequestType } from './types';
import { ActiveBedgeCommandImpl } from './command/impl';

@Injectable()
export class ActiveBedgeService {
  constructor(private readonly commandBus: CommandBus) {}
  update(payload: ActiveBedgeRequestType) {
    return this.commandBus.execute(new ActiveBedgeCommandImpl(payload));
  }
}
