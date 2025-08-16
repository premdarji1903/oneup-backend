import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { DeleteEventTypeCommandImpl } from "../impl"
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common"
import { HttpStatus } from "@nestjs/common"
import { DeleteEventTypeResponse } from "../../types"

@CommandHandler(DeleteEventTypeCommandImpl)
export class DeleteEventTypeCommandHandler
    implements ICommandHandler<DeleteEventTypeCommandImpl> {

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }
    async execute(command: DeleteEventTypeCommandImpl): Promise<DeleteEventTypeResponse> {
        try {
            const { id } = command?.payload
            if (!id) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Please Provide event type id"
                }
            }
            const eventTypeFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.EVENTTYPE
            })

            // get user details
            const getEventTypeDetails = await eventTypeFB.get(id)
            if (!getEventTypeDetails) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Event type Not Found"
                }
            }

            // check if the Event type is already deleted or not
            if (getEventTypeDetails?.isDeleted) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Event type Already Deleted"
                }
            }
            // update the user details
            const EventTypeUpdated = await eventTypeFB?.update(id, { isDeleted: true })

            if (!EventTypeUpdated) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Event type Not Deleted"
                }
            }

            return {
                errors: [],
                status: HttpStatus.OK,
                message: "Event type Deleted SuccessFully"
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