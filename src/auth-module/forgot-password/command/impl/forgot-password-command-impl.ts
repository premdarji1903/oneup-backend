import { ICommand } from '@nestjs/cqrs';
import { ForgotPasswordRequestType } from '../../types';

export class ForgotPasswordCommandImpl implements ICommand {
  constructor(readonly payload: ForgotPasswordRequestType) {}
}
