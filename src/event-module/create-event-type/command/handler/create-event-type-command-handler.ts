import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common"
import { CreateEventTypeCommandImpl } from "../impl"
import { HttpStatus } from "@nestjs/common";

@CommandHandler(CreateEventTypeCommandImpl)
export class CreateEventTypeCommandhandler
    implements ICommandHandler<CreateEventTypeCommandImpl> {
    constructor(
    ) { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(command: CreateEventTypeCommandImpl): Promise<any> {
        try {
            const { payload } = command
            const eventTypeFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.EVENTTYPE
            })
            const eventTypeCollection = await eventTypeFb.collection()
            let isEventTypeExistOrNot = await eventTypeCollection.where("eventTypeName", "==", payload?.eventTypeName?.toLowerCase()).where("isDeleted", "==", false).get()
            isEventTypeExistOrNot = isEventTypeExistOrNot?.docs[0]?.data()
            if (isEventTypeExistOrNot) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Event type is already exist',
                };
            }

            const finalPayload = {
                eventTypeName: payload?.eventTypeName?.toLowerCase(),
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date()
            }
            const savedEventType = await eventTypeFb.create(finalPayload)
            if (!savedEventType) {
                return {
                    data: '',
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Event Type is not created',
                };
            }

            return {
                errors: [],
                status: HttpStatus.CREATED,
                data: savedEventType?.id,
                message: 'Event Type Created successfully',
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
