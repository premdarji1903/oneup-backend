import { ICommand } from "@nestjs/cqrs";
import { updateUserTypes } from "../../types";

export class UpdateUserCommandImpl implements ICommand {
    constructor(readonly payload: updateUserTypes) { }
}