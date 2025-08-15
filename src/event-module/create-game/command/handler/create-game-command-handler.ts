import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common"
import { HttpStatus } from "@nestjs/common";
import { CreateGameCommandImpl } from "../impl";

@CommandHandler(CreateGameCommandImpl)
export class CreateGameCommandHandler
    implements ICommandHandler<CreateGameCommandImpl> {
    constructor() { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(command: CreateGameCommandImpl): Promise<any> {
        try {
            let payload: any = command?.payload
            const gameFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.GAME
            })
            const gameCollection = await gameFB.collection()
            let isGameExistOrNot = await gameCollection.where("name", "==", payload?.name?.toLowerCase()).where("isDeleted", "==", false).get()
            isGameExistOrNot = isGameExistOrNot?.docs[0]?.data()
            if (isGameExistOrNot) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Game is already exist',
                };
            }

            const { logo, ...rest } = payload

            payload = {
                ...rest,
                name: payload?.name?.toLowerCase(),
                isDeleted: false,
                status: Boolean(rest?.status),
                createdAt: new Date(),
                updatedAt: new Date()
            }

            const savedGame = await gameFB.create(payload)
            if (!savedGame) {
                return {
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Game is not created',
                };
            }
            return {
                data: savedGame?.id,
                errors: [],
                status: HttpStatus.OK,
                message: 'Game Created successfully',
            };
        } catch (err) {
            return {
                data: '',
                status: HttpStatus.CONFLICT,
                errors: [err?.message],
                message: `Server Error`,
            };
        }
    }
}