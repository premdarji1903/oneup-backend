import { ICommand } from "@nestjs/cqrs";
import { DeleteEventRequest } from "../../types";

export class DeleteEventCommandImpl implements ICommand {
    constructor(readonly payload: DeleteEventRequest) { }
}