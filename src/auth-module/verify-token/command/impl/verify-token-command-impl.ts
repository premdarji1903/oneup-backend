import { ICommand } from "@nestjs/cqrs";
import { VerifyTokenPayload } from "../../types";

export class VerifyTokenCommandImpl implements ICommand {
    constructor(readonly payload: VerifyTokenPayload) { }
}