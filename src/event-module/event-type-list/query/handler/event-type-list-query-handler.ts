import {  IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { EventTypeListQueryImpl } from "../impl";
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common";
import { HttpStatus, Logger } from "@nestjs/common";
import { EventTypeListTypes } from "../../types";

@QueryHandler(EventTypeListQueryImpl)
export class EventTypeListQueryHandler
    implements IQueryHandler<EventTypeListQueryImpl> {
    constructor() { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(query: EventTypeListQueryImpl): Promise<any> {
        try {

            if (!query?.payload?.page) {
                query.payload.page = 1
            }

            if (!query?.payload?.perPage) {
                query.payload.perPage = 100
            }
            const { page, perPage } = query?.payload
            const offset = (Number(page) - 1) * Number(perPage);
            const finalResponse: EventTypeListTypes = await this.getFilteredData({
                search: query?.payload?.search,
                perPage,
                offset
            })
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
    async getFilteredData(query: any): Promise<EventTypeListTypes> {
        try {
            let finalResponse;
            const EventTypeFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.EVENTTYPE
            })
            const EventTypeCollection = await EventTypeFb?.collection()
            const baseQuery = EventTypeCollection
                .where('isDeleted', '==', false)
                .orderBy('createdAt');

            // If search is empty, use offset + limit directly
            if (!query?.search) {
                const getUserDetails = await baseQuery
                    .offset(Number(query?.offset))
                    .limit(Number(query?.perPage))
                    .get();

                const countSnapshot = await baseQuery.count().get();
                const totalCount = countSnapshot?.data().count ?? 0;

                finalResponse = getUserDetails.docs.map(doc => {
                    const data = doc.data();
                    return {
                        id: doc.id,
                        eventTypeName: data?.eventTypeName,
                    };
                });

                return {
                    EventTypeDetails: finalResponse, count: totalCount
                };
            }

            // 🔍 If search exists, fetch more and filter in memory
            const searchSnapshot = await baseQuery.limit(1000).get(); // Adjust limit as needed

            const allMatchedUsers = searchSnapshot.docs
                .map(doc => {
                    const data = doc.data();
                    return {
                        id: doc.id,
                        eventTypeName: data?.eventTypeName,
                    };
                })
                .filter(EventType =>
                    EventType?.name?.toLowerCase().includes(query?.search?.toLowerCase())
                );
            const totalCount = allMatchedUsers?.length;
            // Apply offset + pagination in memory
            finalResponse = allMatchedUsers
                .slice(Number(query?.offset), Number(query?.offset) + Number(query?.perPage))
                .map(EventType => ({
                    id: EventType.id,
                    eventTypeName: EventType?.eventTypeName,
                }));

            return {
                EventTypeDetails: finalResponse, count: totalCount,
            };
        }
        catch (err) {
            Logger.error('Error occured inside the filtred function', err?.message)
        }
    }
}
