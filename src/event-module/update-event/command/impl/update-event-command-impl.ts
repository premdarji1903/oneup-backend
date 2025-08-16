import { ICommand } from "@nestjs/cqrs";
import { updateEvents } from "../../types";

export class UpdateEventCommandImpl implements ICommand {
    constructor(readonly payload: updateEvents) { }
}