import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { HttpStatus } from "@nestjs/common";
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common";
import { UpdateEventCommandImpl } from "../impl";
import { updateEventsResponse } from "../../types";

@CommandHandler(UpdateEventCommandImpl)
export class UpdateEventCommandHandler
    implements ICommandHandler<UpdateEventCommandImpl> {

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }
    async execute(command: UpdateEventCommandImpl): Promise<updateEventsResponse> {
        try {
            const { eventId, ...rest } = command?.payload
            const EventFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.EVENT
            })

            const isEventExistOrNot = await EventFB.get(eventId)

            if (!isEventExistOrNot || isEventExistOrNot?.isDeleted) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Event Type Not Exist"
                }
            }
            // update the user details
            const EventUpdated = await EventFB?.update(eventId, rest)

            if (!EventUpdated) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Event Not Updated"
                }
            }
            return {
                errors: [],
                status: HttpStatus.OK,
                message: "Event Updated SuccessFully"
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