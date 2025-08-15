import { ICommand } from "@nestjs/cqrs";
import { DeleteGameRequest } from "../../types";

export class DeleteGameCommandImpl implements ICommand {
    constructor(readonly payload: DeleteGameRequest) { }
}