import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { DeleteGameCommandImpl } from "../impl"
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common"
import { HttpStatus } from "@nestjs/common"
import { DeleteGameResponse } from "../../types"

@CommandHandler(DeleteGameCommandImpl)
export class DeleteGameCommandHandler
    implements ICommandHandler<DeleteGameCommandImpl> {

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }
    async execute(command: DeleteGameCommandImpl): Promise<DeleteGameResponse> {
        try {
            const { id } = command?.payload
            if (!id) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Please Provide game id"
                }
            }
            const gameFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.GAME
            })

            // get user details
            const getGameDetails = await gameFB.get(id)
            if (!getGameDetails) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Game Not Found"
                }
            }

            // check if the game is already deleted or not
            if (getGameDetails?.isDeleted) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Game Already Deleted"
                }
            }
            // update the user details
            const gameUpdated = await gameFB?.update(id, { isDeleted: true })

            if (!gameUpdated) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: "Game Not Deleted"
                }
            }

            return {
                errors: [],
                status: HttpStatus.OK,
                message: "Game Deleted SuccessFully"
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