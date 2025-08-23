import { ICommandHandler, QueryHandler } from "@nestjs/cqrs";
import { GetEventByIdQueryImpl } from "../impl";
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common";
import { HttpStatus } from "@nestjs/common";
import { getEventByIdResponse } from "../../types";

@QueryHandler(GetEventByIdQueryImpl)
export class GetEventByIdQueryHandler
    implements ICommandHandler<GetEventByIdQueryImpl> {
    constructor() { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(query: GetEventByIdQueryImpl): Promise<getEventByIdResponse> {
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
            const eventFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.EVENT
            })
            const eventData = await eventFb?.get(id)
            if (!eventData) {
                return {
                    data: undefined,
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Event Not Found',
                };
            }
            if (eventData?.isDeleted) {
                return {
                    data: undefined,
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Event Not Found',
                };
            }
            // ---- Fetch eventTypes details ----
            let eventTypesData: any[] = [];
            if (eventData?.eventTypes?.length) {
                const eventTypeFb: firebaseFunctionsTypes = await this.fb({
                    collectionName: collections.EVENTTYPE
                })
                const eventTypeDocs = await Promise.all(
                    eventData?.eventTypes?.map(async (id: string) => {
                        const eventType = await eventTypeFb?.get(id)
                        return {
                            id: eventType?.id,
                            eventTypeName: eventType?.eventTypeName,
                            isDeleted: eventType?.isDeleted
                        }
                    }
                    )
                );

                eventTypesData = eventTypeDocs
                    .filter(doc => doc?.isDeleted === false);
            }

            // ---- Fetch games details ----
            let gamesData: any[] = [];
            if (eventData?.games?.length) {
                const gameFb: firebaseFunctionsTypes = await this.fb({
                    collectionName: collections.GAME
                })
                const gameDocs = await Promise.all(
                    eventData?.games?.map(async (id: string) => {
                        const gameData = await gameFb?.get(id)
                        return {
                            id: gameData?.id,
                            name: gameData?.name,
                            status: gameData?.status,
                            description: gameData?.description,
                            isDeleted: gameData?.isDeleted
                        }
                    }
                    )
                );
                gamesData = gameDocs
                    .filter(doc => doc?.isDeleted === false);
            }
            const finalResponse = {
                id,
                name: eventData?.name ?? '',
                description: eventData?.description ?? '',
                startDate: eventData?.startDate ?? '',
                endDate: eventData?.endDate ?? '',
                games: gamesData,
                eventtypes: eventTypesData
            }
            return {
                data: finalResponse,
                errors: [],
                status: HttpStatus.OK,
                message: 'Event Data Fetched successfully',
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
