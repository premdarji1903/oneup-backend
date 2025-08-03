import { Injectable } from "@nestjs/common";
import { CommandBus } from "@nestjs/cqrs";
import { LoginRequestType } from "./types";
import { LoginCommandImpl } from "./command/impl/login-command-impl";

@Injectable()
export class LoginService {
  constructor(private commandBus: CommandBus) { }
  async login(loginPayload: LoginRequestType) {
    return this.commandBus.execute(new LoginCommandImpl(loginPayload))
  }
}
