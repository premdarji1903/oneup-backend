import { Injectable } from '@nestjs/common';
import { updateBedges } from './types';
import { CommandBus } from '@nestjs/cqrs';
import { UpdateBedgeCommandImpl } from './command/impl';

@Injectable()
export class UpdateBedgeService {
  constructor(private readonly commandBus: CommandBus) {}
  update(updateUpdateBedgeDto: updateBedges) {
    return this.commandBus.execute(
      new UpdateBedgeCommandImpl(updateUpdateBedgeDto),
    );
  }
}
