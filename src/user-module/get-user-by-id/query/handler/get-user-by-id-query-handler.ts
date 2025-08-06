import { ICommandHandler, QueryHandler } from "@nestjs/cqrs";
import { GetUserByIdQueryImpl } from "../impl";
import { collections, firebaseFunctionsTypes, oneup, RoleEnum } from "@oneup/common";
import { HttpStatus } from "@nestjs/common";
import { getUserByIdResponse, userDetails } from "../../types";

@QueryHandler(GetUserByIdQueryImpl)
export class GetUserByIdQueryHandler
    implements ICommandHandler<GetUserByIdQueryImpl> {
    constructor() { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(query: GetUserByIdQueryImpl): Promise<getUserByIdResponse> {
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
            const userFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.USER
            })
            const userData = await userFb?.get(id)
            if (!userData) {
                return {
                    data: undefined,
                    errors: [],
                    status: HttpStatus.OK,
                    message: 'User Not Found',
                };
            }
            if (userData?.isDeleted) {
                return {
                    data: undefined,
                    errors: [],
                    status: HttpStatus.OK,
                    message: 'User Not Found',
                };
            }
            if (!userData?.isOtpVerified) {
                return {
                    data: undefined,
                    errors: [],
                    status: HttpStatus.OK,
                    message: 'User Does not Completed The Registration',
                };
            }
            const { dob, userName, playerId, name, address, email, role } = userData
            const finalResponse: userDetails = {
                dob, userName, playerId, name, address, email,
                id,
                role: role === RoleEnum?.ADMIN ? 'ADMIN' : "USER"
            }
            return {
                data: finalResponse,
                errors: [],
                status: HttpStatus.OK,
                message: 'User Data Fetched successfully',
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
