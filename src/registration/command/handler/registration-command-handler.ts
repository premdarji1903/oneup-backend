import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { collections, firebaseFunctionsTypes, oneup, RoleEnum } from "@oneup/common"
import { RegistrationCommandImpl } from "../impl"
import { createUserPayload } from "../../types/registration-types"
import * as bcrypt from 'bcryptjs';
import { HttpStatus } from "@nestjs/common";

@CommandHandler(RegistrationCommandImpl)
export class RegistrationCommandHandler
    implements ICommandHandler<RegistrationCommandImpl> {
    constructor(
    ) { }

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
}