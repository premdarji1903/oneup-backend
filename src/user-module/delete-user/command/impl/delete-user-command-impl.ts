import { ICommand } from "@nestjs/cqrs";
import { DeleteUserRequest } from "../../types";

export class DeleteUserCommandImpl implements ICommand {
    constructor(readonly payload: DeleteUserRequest) { }
}