import { Injectable } from '@nestjs/common';
import { VerifyTokenPayload } from './types';
import { CommandBus } from '@nestjs/cqrs';
import { VerifyTokenCommandImpl } from './command/impl';

@Injectable()
export class VerifyTokenService {
  constructor(private commandBus: CommandBus) { }
  async verifyToken(verifyToken: VerifyTokenPayload) {
    return this.commandBus.execute(new VerifyTokenCommandImpl(verifyToken))
  }
}
