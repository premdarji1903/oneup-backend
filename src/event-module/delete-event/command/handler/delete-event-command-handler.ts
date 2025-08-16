import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { DeleteEventCommandImpl } from "../impl"
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common"
import { HttpStatus } from "@nestjs/common"
import { DeleteEventResponse } from "../../types"

@CommandHandler(DeleteEventCommandImpl)
export class DeleteEventCommandHandler
    implements ICommandHandler<DeleteEventCommandImpl> {

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }
    async execute(command: DeleteEventCommandImpl): Promise<DeleteEventResponse> {
        try {
            const { id } = command?.payload
            if (!id) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Please Provide event type id"
                }
            }
            const EventFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.EVENT
            })

            // get user details
            const getEventDetails = await EventFB.get(id)
            if (!getEventDetails) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Event Not Found"
                }
            }

            // check if the Event type is already deleted or not
            if (getEventDetails?.isDeleted) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Event Already Deleted"
                }
            }
            // update the event details
            const eventUpdated = await EventFB?.update(id, { isDeleted: true })

            if (!eventUpdated) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Event Not Deleted"
                }
            }

            return {
                errors: [],
                status: HttpStatus.OK,
                message: "Event Deleted SuccessFully"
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