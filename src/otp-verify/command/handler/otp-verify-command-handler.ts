import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common"
import { HttpStatus } from "@nestjs/common";
import { OtpVerifyCommandImpl } from "../impl";

@CommandHandler(OtpVerifyCommandImpl)
export class OtpVerifyCommandHandler
    implements ICommandHandler<OtpVerifyCommandImpl> {
    constructor(
    ) { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(command: OtpVerifyCommandImpl): Promise<any> {
        try {
            const { id, otp } = command?.payload
            const otpFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.OTP
            })
            const otpCollection = await otpFb.collection()
            // check if the otp is valid or not
            const otpData = await otpCollection.where('userId', '==', id)
                .where('otp', '==', otp)
                .where('expiresAt', '>', new Date())
                .get();

            if (otpData.empty) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Otp Invalid',
                };
            }

            // update the user data
            const userFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.USER
            })
            await userFB.update(id, { isOtpVerified: true })
            return {
                errors: [],
                status: HttpStatus.OK,
                message: 'Otp Verify successfully',
            };
        } catch (err) {
            return {
                status: HttpStatus.CONFLICT,
                errors: [err?.message],
                message: `Server Error`,
            };
        }
    }

}
