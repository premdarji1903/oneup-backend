import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { HttpStatus } from "@nestjs/common";
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common";
import { UpdateGameCommandImpl } from "../impl";
import { upateGameResponse } from "../../types";

@CommandHandler(UpdateGameCommandImpl)
export class UpdateGameCommandHandler
    implements ICommandHandler<UpdateGameCommandImpl> {

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }
    async execute(command: UpdateGameCommandImpl): Promise<upateGameResponse> {
        try {
            const { gameId, ...rest } = command?.payload
            let updatedData = { ...rest, status: rest?.status === "true" ? true : false }
            if (rest?.logo) {
                delete updatedData?.logo
                updatedData = {
                    ...updatedData
                }
            }
            const gameFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.GAME
            })
            // update the user details
            const gameUpdated = await gameFB?.update(gameId, updatedData)

            if (!gameUpdated) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Game Not Updated"
                }
            }
            return {
                errors: [],
                status: HttpStatus.OK,
                message: "Game Updated SuccessFully"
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