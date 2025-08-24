import { ICommandHandler, QueryHandler } from "@nestjs/cqrs";
import { GameListQueryImpl } from "../impl";
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common";
import { HttpStatus, Logger } from "@nestjs/common";
import { GameListTypes } from "../../types";

@QueryHandler(GameListQueryImpl)
export class GameListQueryHandler
    implements ICommandHandler<GameListQueryImpl> {
    constructor() { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(query: GameListQueryImpl): Promise<any> {
        try {

            if (!query?.payload?.page) {
                query.payload.page = 1
            }

            if (!query?.payload?.perPage) {
                query.payload.perPage = 100
            }
            const { page, perPage } = query?.payload
            const offset = (Number(page) - 1) * Number(perPage);
            const finalResponse: GameListTypes = await this.getFilteredData({
                search: query?.payload?.search,
                perPage,
                offset,
                type: query?.payload?.type
            })
            return {
                data: finalResponse,
                errors: [],
                status: HttpStatus.OK,
                message: 'Game Data Fetched successfully',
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
    async getFilteredData(payload: any): Promise<GameListTypes> {
        try {
            const gameFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.GAME
            })
            const gameCollection = await gameFb?.collection()
            let query = gameCollection
                .where('isDeleted', '==', false)
                .orderBy('createdAt');

            if (payload?.type?.toLowerCase() === "event") {
                query = gameCollection
                    .where('isDeleted', '==', false)
                    .where('status', '==', true)
                    .orderBy('createdAt');
            }
            return this.getGameListing(query, payload)
        }
        catch (err) {
            Logger.error('Error occured inside the filtred function', err?.message)
        }
    }
    async getGameListing(baseQuery: any, query: any) {
        try {
            let finalResponse;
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
                        name: data?.name,
                        description: data.description,
                        logo: data.logo,
                        status: data.status,
                    };
                });

                return {
                    gameDetails: finalResponse, count: totalCount
                };
            }

            // 🔍 If search exists, fetch more and filter in memory
            const searchSnapshot = await baseQuery.limit(1000).get(); // Adjust limit as needed

            const allMatchedUsers = searchSnapshot.docs
                .map(doc => {
                    const data = doc.data();
                    return {
                        id: doc.id,
                        name: data?.name,
                        description: data.description,
                        logo: data.logo,
                        status: data.status,
                    };
                })
                .filter(game =>
                    game?.name?.toLowerCase().includes(query?.search?.toLowerCase())
                );
            const totalCount = allMatchedUsers?.length;
            // Apply offset + pagination in memory
            finalResponse = allMatchedUsers
                .slice(Number(query?.offset), Number(query?.offset) + Number(query?.perPage))
                .map(game => ({
                    id: game.id,
                    name: game?.name,
                    description: game.description,
                    logo: game.logo,
                    status: game.status,
                }));

            return {
                gameDetails: finalResponse, count: totalCount,
            };
        }
        catch (err) {
            Logger.error('Error occured inside the get game listing -->', err?.message)
        }
    }
}
