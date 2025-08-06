import { ICommand } from "@nestjs/cqrs";
import { otpVerifyPayload } from "../../types";

export class OtpVerifyCommandImpl implements ICommand {
    constructor(readonly payload: otpVerifyPayload) { }
}