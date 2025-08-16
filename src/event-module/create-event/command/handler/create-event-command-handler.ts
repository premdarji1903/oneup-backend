import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common"
import { CreateEventCommandImpl } from "../impl"
import { HttpStatus } from "@nestjs/common";
import { CreateEventResponse } from "../../types";

@CommandHandler(CreateEventCommandImpl)
export class CreateEventCommandhandler
    implements ICommandHandler<CreateEventCommandImpl> {
    constructor(
    ) { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(command: CreateEventCommandImpl): Promise<CreateEventResponse> {
        try {
            const { payload } = command
            const eventFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.EVENT
            })
            const eventCollection = await eventFb.collection()
            let isEventExistOrNot = await eventCollection.where("name", "==", payload?.name?.toLowerCase()).where("isDeleted", "==", false).get()
            isEventExistOrNot = isEventExistOrNot?.docs[0]?.data()
            if (isEventExistOrNot) {
                return {
                    data: '',
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Event is already exist',
                };
            }

            const finalPayload = {
                ...payload,
                name: payload?.name?.toLowerCase(),
                description: payload?.description?.trimStart()?.toLowerCase(),
                date: payload?.date?.trim(),
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date()
            }
            const savedEvent = await eventFb.create(finalPayload)
            if (!savedEvent) {
                return {
                    data: '',
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Event is not created',
                };
            }

            return {
                errors: [],
                status: HttpStatus.CREATED,
                data: savedEvent?.id,
                message: 'Event Created successfully',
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
