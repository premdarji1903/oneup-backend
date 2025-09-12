import { Injectable } from '@nestjs/common';
import { DeleteBedgeRequest } from './types';
import { DeleteBedgeCommandImpl } from './command/impl';
import { CommandBus } from '@nestjs/cqrs';

@Injectable()
export class DeleteBedgeService {
  constructor(private readonly commandBus: CommandBus) {}
  deleteBedge(payload: DeleteBedgeRequest) {
    return this.commandBus.execute(new DeleteBedgeCommandImpl(payload));
  }
}
