import { ICommand } from "@nestjs/cqrs";
import { updateEventTypes } from "../../types";

export class UpdateEventTypeCommandImpl implements ICommand {
    constructor(readonly payload: updateEventTypes) { }
}