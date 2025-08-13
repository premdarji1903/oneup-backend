import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { LogOutCommandImpl } from './command/impl';
import { logoutRequestType, logoutResponsetype } from './types';

@Injectable()
export class LogoutService {
  constructor(private readonly comandBus: CommandBus) { }
  async logout(payload: logoutRequestType): Promise<logoutResponsetype> {
    return this.comandBus.execute(new LogOutCommandImpl(payload))
  }
}
