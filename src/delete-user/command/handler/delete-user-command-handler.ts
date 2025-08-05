import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { DeleteUserCommandImpl } from "../impl"
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common"
import { HttpStatus, Logger } from "@nestjs/common"
import { DeleteUserResponse } from "../../types"

@CommandHandler(DeleteUserCommandImpl)
export class DeleteUserCommandHandler
    implements ICommandHandler<DeleteUserCommandImpl> {

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }
    async execute(command: DeleteUserCommandImpl): Promise<DeleteUserResponse> {
        try {
            const { id } = command?.payload
            if (!id) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Please Provide userId"
                }
            }
            const userFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.USER
            })

            // get user details
            const getUserDetails = await userFb.get(id)
            if (!getUserDetails) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "User Not Found"
                }
            }

            // check if the user is already deleted or not
            if (getUserDetails?.isDeleted) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "User Already Deleted"
                }
            }

            // check if the user is completed registered or not
            if (!getUserDetails?.isOtpVerified) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "User Already Deleted"
                }
            }
            // update the user details
            const userUpdated = await userFb?.update(id, { isDeleted: true })

            if (!userUpdated) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "User Not Deleted"
                }
            }
            // delete the user session
            await this.removeOldSession(id)
            return {
                errors: [],
                status: HttpStatus.OK,
                message: "User Deleted SuccessFully"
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
    async removeOldSession(id: string) {
        try {
            const sessionFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.SESSION
            })
            const sessionCollection = await sessionFb.collection()
            const getAllSession = await sessionCollection.where('userId', '==', id).get()
            const sessionIds = await getAllSession?.docs?.map((doc: any) => doc?.id)
            sessionIds?.forEach(async (element: string) => {
                await sessionFb.delete(element)
                Logger.log(`Session Deleted--> ${element}`)
            });
        }
        catch (err) {
            Logger.error('Error occured while removing the session')
        }
    }
}