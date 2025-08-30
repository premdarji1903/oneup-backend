import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { ForgotPasswordRequestType, ForgotPasswordResponse } from './types';
import { ForgotPasswordCommandImpl } from './command/impl';

@Injectable()
export class ForgotPasswordService {
  constructor(private commandBus: CommandBus) {}

  async forgotPassword(
    payload: ForgotPasswordRequestType,
  ): Promise<ForgotPasswordResponse> {
    return this.commandBus.execute(new ForgotPasswordCommandImpl(payload));
  }
}
