import { ICommandHandler, QueryHandler } from "@nestjs/cqrs";
import { GetEventTypeByIdQueryImpl } from "../impl";
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common";
import { HttpStatus } from "@nestjs/common";
import { EventTypeDetails, getEventTypeByIdResponse } from "../../types";

@QueryHandler(GetEventTypeByIdQueryImpl)
export class GetEventTypeByIdQueryHandler
    implements ICommandHandler<GetEventTypeByIdQueryImpl> {
    constructor() { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(query: GetEventTypeByIdQueryImpl): Promise<getEventTypeByIdResponse> {
        try {
            if (!query?.payload?.id) {
                return {
                    data: undefined,
                    status: HttpStatus.CONFLICT,
                    errors: [],
                    message: `Please Provide User id`,
                }
            }
            const { id } = query?.payload
            const EventTypeFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.EVENTTYPE
            })
            const EventTypeData = await EventTypeFb?.get(id)
            if (!EventTypeData) {
                return {
                    data: undefined,
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'EventType Not Found',
                };
            }
            if (EventTypeData?.isDeleted) {
                return {
                    data: undefined,
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'EventType Not Found',
                };
            }

            const { eventTypeName } = EventTypeData
            const finalResponse: EventTypeDetails = {
                eventTypeName,
                id,
            }
            return {
                data: finalResponse,
                errors: [],
                status: HttpStatus.OK,
                message: 'EventType Data Fetched successfully',
            };
        } catch (err) {
            return {
                data: undefined,
                status: HttpStatus.CONFLICT,
                errors: [err?.message],
                message: `Server Error`,
            };
        }
    }
}
