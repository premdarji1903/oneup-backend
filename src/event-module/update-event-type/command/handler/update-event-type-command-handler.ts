import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { HttpStatus } from "@nestjs/common";
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common";
import { UpdateEventTypeCommandImpl } from "../impl";
import { updateEventTypesResponse } from "../../types";

@CommandHandler(UpdateEventTypeCommandImpl)
export class UpdateEventTypeCommandHandler
    implements ICommandHandler<UpdateEventTypeCommandImpl> {

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }
    async execute(command: UpdateEventTypeCommandImpl): Promise<updateEventTypesResponse> {
        try {
            const { eventTypeId, eventTypeName } = command?.payload
            const eventTypeFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.EVENTTYPE
            })

            const isEventTypeExistOrNot = await eventTypeFB.get(eventTypeId)

            if (!isEventTypeExistOrNot || isEventTypeExistOrNot?.isDeleted) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Event Type Not Exist"
                }
            }
            // update the user details
            const eventTypeUpdated = await eventTypeFB?.update(eventTypeId, { eventTypeName })

            if (!eventTypeUpdated) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Event Type Not Updated"
                }
            }
            return {
                errors: [],
                status: HttpStatus.OK,
                message: "Event Type Updated SuccessFully"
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