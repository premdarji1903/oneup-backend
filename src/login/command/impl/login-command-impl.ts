import { ICommand } from "@nestjs/cqrs";
import { LoginRequestType } from "../../types";


export class LoginCommandImpl implements ICommand {
    constructor(readonly payload: LoginRequestType) { }
}