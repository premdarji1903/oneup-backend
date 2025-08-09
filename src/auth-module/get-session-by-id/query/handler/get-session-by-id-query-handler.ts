import { ICommandHandler, QueryHandler } from "@nestjs/cqrs";
import { GetSessionByIdQueryImpl } from "../impl";
import { collections, firebaseFunctionsTypes, oneup, RoleEnum } from "@oneup/common";
import { HttpStatus } from "@nestjs/common";

@QueryHandler(GetSessionByIdQueryImpl)
export class GetSessionByIdQueryHandler
    implements ICommandHandler<GetSessionByIdQueryImpl> {
    constructor() { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(query: GetSessionByIdQueryImpl): Promise<any> {
        try {
            const { id } = query?.payload
            const sessionFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.SESSION
            })
            const sessionCollection = await sessionFb?.collection()
            let getSessionDetails = await sessionCollection.where("token", '==', id).get()
            getSessionDetails = getSessionDetails?.docs[0] ? getSessionDetails?.docs[0]?.data() : null;
            if (!getSessionDetails) {
                return {
                    data: null,
                    errors: [],
                    status: HttpStatus.CONFLICT,
                    message: 'Session Details Not Found',
                };
            }
            const { name, username, dob, address, email, isPaid, role, token, playerId } = getSessionDetails
            const finalResponse = {
                name,
                username,
                dob,
                address,
                email,
                isPaid,
                isAdmin: role === RoleEnum.ADMIN ? true : false,
                token,
                playerId
            }
            return {
                data: finalResponse,
                errors: [],
                status: HttpStatus.OK,
                message: 'Session Data Fetched successfully',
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
