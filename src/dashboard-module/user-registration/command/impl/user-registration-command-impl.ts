import { ICommand } from "@nestjs/cqrs";
import { UserRegistrationRequest } from "../../types";

export class UserRegistrationCommandImpl implements ICommand {
    constructor(readonly payload: UserRegistrationRequest) { }
}