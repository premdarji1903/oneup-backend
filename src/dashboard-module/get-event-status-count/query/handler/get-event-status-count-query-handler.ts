import { ICommandHandler, QueryHandler } from "@nestjs/cqrs";
import { GetEventStatusCountQueryImpl } from "../impl";
import { collections, firebaseFunctionsTypes, oneup, } from "@oneup/common";
import { HttpStatus } from "@nestjs/common";
import { countTypes, getEventStatusCountResponse, statusEnum } from "../../types";

@QueryHandler(GetEventStatusCountQueryImpl)
export class GetEventStatusCountQueryHandler
    implements ICommandHandler<GetEventStatusCountQueryImpl> {
    constructor() { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(query: GetEventStatusCountQueryImpl): Promise<getEventStatusCountResponse> {
        try {

            if (!query?.payload?.eventTypeId) {
                return {
                    data: undefined,
                    status: HttpStatus.CONFLICT,
                    errors: [],
                    message: `Please Provide EventType id`,
                }
            }
            const { eventTypeId } = query?.payload

            const eventFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.EVENT
            })

            const eventCollection = await eventFb.collection()

            let result = await eventCollection?.where("eventTypes", "array-contains", eventTypeId).where('isDeleted', '==', false).get()
            result = result?.docs?.length ? result?.docs?.map(data => data?.data()) : []
            const finalResponse = this.getEventStatusCount(result)

            return {
                data: finalResponse,
                errors: [],
                status: HttpStatus.OK,
                message: 'Event Count Data Fetched successfully',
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

    getEventStatusCount(events: any) {
        const today: Date = new Date();
        today.setHours(0, 0, 0, 0); // normalize today (ignore time)

        const counts: countTypes = { [statusEnum.COMPLETED]: 0, [statusEnum.ONGOING]: 0, [statusEnum.UPCOMING]: 0 };

        // check if th length is exist or not
        if (!events?.length) {
            return counts
        }

        events.forEach(event => {
            const start: Date = new Date(event.startDate);
            const end: Date = new Date(event.endDate);

            start.setHours(0, 0, 0, 0);
            end.setHours(0, 0, 0, 0);

            if (end < today) {
                counts[statusEnum.COMPLETED]++;
            } else if (start > today) {
                counts[statusEnum.UPCOMING]++;
            } else {
                counts[statusEnum.ONGOING]++;
            }
        });
        return counts;
    }
}
