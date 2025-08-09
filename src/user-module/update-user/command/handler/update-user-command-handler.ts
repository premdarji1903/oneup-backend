import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { UpdateUserCommandImpl } from "../impl";
import { upateUserResponse } from "../../types";
import { HttpStatus } from "@nestjs/common";
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common";

@CommandHandler(UpdateUserCommandImpl)
export class UpdateUserCommandHandler
    implements ICommandHandler<UpdateUserCommandImpl> {

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }
    async execute(command: UpdateUserCommandImpl): Promise<upateUserResponse> {
        try {
            const { userId, ...rest } = command?.payload
            let updatedData = { ...rest }
            if (rest?.idCard) {
                delete updatedData?.idCard
                updatedData = {
                    ...updatedData
                }
            }
            const userFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.USER
            })
            // update the user details
            const userUpdated = await userFb?.update(userId, updatedData)

            if (!userUpdated) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "User Not Updated"
                }
            }
            return {
                errors: [],
                status: HttpStatus.OK,
                message: "User Updated SuccessFully"
            }
        }
        catch (err) {
            return {
                errors: [err?.message],
                status: HttpStatus.INTERNAL_SERVER_ERROR,
                message: "Server Error"
            }
        }
    }
}