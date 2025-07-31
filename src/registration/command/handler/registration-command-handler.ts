import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { collections, CommonService, firebaseFunctionsTypes, oneup, RoleEnum } from "@oneup/common"
import { RegistrationCommandImpl } from "../impl"
import { createUserPayload } from "../../types/registration-types"
import * as bcrypt from 'bcryptjs';
import { HttpStatus, Logger } from "@nestjs/common";
import { EmailConfigurationService } from "@oneup/common";
import { emailTemplate } from "../../template";
import * as dayjs from 'dayjs';

@CommandHandler(RegistrationCommandImpl)
export class RegistrationCommandHandler
    implements ICommandHandler<RegistrationCommandImpl> {
    private readonly sendEmail: EmailConfigurationService
    constructor(
        private readonly commonService: CommonService
    ) {
        this.sendEmail = this.commonService.getEmailService()
    }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(command: RegistrationCommandImpl): Promise<any> {
        try {
            const userCollection: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.USER
            })
            const { idCard, confirmPassword, ...rest } = command?.payload
            // logic to save file
            const password: string = await bcrypt.hash(rest?.password, 10)
            // final payload to inster in the data
            const finalPayload: createUserPayload = {
                ...rest,
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
                playerId: '',
                isOtpVerified: false,
                password,
                confirmPassword: password,
                role: RoleEnum.USER
            }
            const savedUserData = await userCollection.create({ ...finalPayload })
            // generate otp 
            const otp: number = Math.floor(100000 + Math.random() * 900000);
            // save and send otp to the user
            await this.sendEmailToUser({ otp, email: finalPayload?.email, name: finalPayload?.name, id: savedUserData?.id })
            // get otp
            // const otpCollection: firebaseFunctionsTypes = await this.fb({
            //     collectionName: collections.OTP
            // })
            // const validDocs = await otpCollection.collection()
            // const otp = await validDocs.where('expiresAt', '>', new Date())
            //     .get()
            // console.log("data", otp?.docs.map(doc => ({
            //     id: doc.id,
            //     ...doc.data(),
            // })))
            return {
                errors: [],
                status: HttpStatus.CREATED,
                data: savedUserData?.id,
                message: 'User Registered successfully',
            };
        } catch (err) {
            return {
                status: HttpStatus.CONFLICT,
                data: '',
                errors: [err?.message],
                message: `Server Error`,
            };
        }
    }
    async sendEmailToUser({ email, otp, name, id }) {
        try {
            await this.sendEmail.sendEmail({
                name,
                email,
                subject: "🔐 Your OTP for OneUp App For Registration",
                html: emailTemplate(otp, name)
            })

            const userCollection: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.OTP
            })
            const data = {
                otp,
                email,
                name,
                id,
                expiresAt: dayjs().add(10, 'minute').toDate(), // returns JS Date object
            };
            await userCollection.create({ ...data }).catch((err: any) => {
                Logger.error("Error while insert otp in collection---->", err?.message)
            });
        }
        catch (err) {
            Logger.error("Error occured inside the sendEmailToUser Function- --->", err?.message)
        }
    }
}
