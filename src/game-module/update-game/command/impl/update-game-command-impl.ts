import { ICommand } from "@nestjs/cqrs";
import { updateGameTypes } from "../../types";

export class UpdateGameCommandImpl implements ICommand {
    constructor(readonly payload: updateGameTypes) { }
}