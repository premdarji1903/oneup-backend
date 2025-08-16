import { ICommand } from "@nestjs/cqrs";
import { CreateEventType } from "../../types";

export class CreateEventTypeCommandImpl implements ICommand {
    constructor(readonly payload: CreateEventType) { }
}