import { ICommand } from '@nestjs/cqrs';
import { CreateAdd } from '../../types';

export class CreateAddCommandImpl implements ICommand {
  constructor(readonly payload: CreateAdd) {}
}
