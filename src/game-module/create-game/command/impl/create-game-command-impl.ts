import { ICommand } from "@nestjs/cqrs";
import { createGameType } from "../../types";

export class CreateGameCommandImpl implements ICommand {
    constructor(readonly payload: createGameType) { }
}