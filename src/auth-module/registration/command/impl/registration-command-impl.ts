import { ICommand } from "@nestjs/cqrs";
import { createUserPayload } from "../../types/registration-types";

export class RegistrationCommandImpl implements ICommand {
    constructor(readonly payload: createUserPayload) { }
}