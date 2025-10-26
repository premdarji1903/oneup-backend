import { ICommand } from '@nestjs/cqrs';
import { updateAdds } from '../../types';

export class UpdateAddCommandImpl implements ICommand {
  constructor(readonly payload: updateAdds) {}
}
