import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { CreateBedge } from './types';
import { CreateBedgeCommandImpl } from './command/impl';

@Injectable()
export class CreateBedgeService {
  constructor(private readonly commandBus: CommandBus) {}
  createBedge(createCreateBedgeDto: CreateBedge) {
    return this.commandBus.execute(
      new CreateBedgeCommandImpl(createCreateBedgeDto),
    );
  }
}
