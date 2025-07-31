import { ICommand } from "@nestjs/cqrs";
import { otpVerifyPayload } from "src/otp-verify/types";

export class OtpVerifyCommandImpl implements ICommand {
    constructor(readonly payload: otpVerifyPayload) { }
}