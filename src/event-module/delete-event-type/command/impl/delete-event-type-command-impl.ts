import { ICommand } from "@nestjs/cqrs";
import { DeleteEventTypeRequest } from "../../types";

export class DeleteEventTypeCommandImpl implements ICommand {
    constructor(readonly payload: DeleteEventTypeRequest) { }
}