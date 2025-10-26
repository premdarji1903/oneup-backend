import { Injectable } from '@nestjs/common';
import { updateAdds } from './types';
import { CommandBus } from '@nestjs/cqrs';
import { UpdateAddCommandImpl } from './command/impl';

@Injectable()
export class UpdateAddService {
  constructor(private readonly commandBus: CommandBus) {}
  update(updateUpdateAddDto: updateAdds) {
    return this.commandBus.execute(
      new UpdateAddCommandImpl(updateUpdateAddDto),
    );
  }
}
