import { ICommand } from "@nestjs/cqrs";
import { logoutRequestType } from "../../types";

export class LogOutCommandImpl implements ICommand {
    constructor(readonly payload: logoutRequestType) { }
}