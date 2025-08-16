import { ICommand } from "@nestjs/cqrs";
import { CreateEvent } from "../../types";

export class CreateEventCommandImpl implements ICommand {
    constructor(readonly payload: CreateEvent) { }
}