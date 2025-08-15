import { ICommandHandler, QueryHandler } from "@nestjs/cqrs";
import { GetGameByIdQueryImpl } from "../impl";
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common";
import { HttpStatus } from "@nestjs/common";
import { gameDetails, getGameByIdResponse } from "../../types";

@QueryHandler(GetGameByIdQueryImpl)
export class GetGameByIdQueryHandler
    implements ICommandHandler<GetGameByIdQueryImpl> {
    constructor() { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(query: GetGameByIdQueryImpl): Promise<getGameByIdResponse> {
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
            const gameFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.GAME
            })
            const gameData = await gameFb?.get(id)
            if (!gameData) {
                return {
                    data: undefined,
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Game Not Found',
                };
            }
            if (gameData?.isDeleted) {
                return {
                    data: undefined,
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Game Not Found',
                };
            }

            const { name, description, status } = gameData
            const finalResponse: gameDetails = {
                name,
                description,
                status,
                id,
            }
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
}
