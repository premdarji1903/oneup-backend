import { ICommandHandler, QueryHandler } from "@nestjs/cqrs";
import { UserListQueryImpl } from "../impl";
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common";
import { HttpStatus, Logger } from "@nestjs/common";
import { UserListResponse, userListTypes } from "../../types";

@QueryHandler(UserListQueryImpl)
export class UserListQueryHandler
    implements ICommandHandler<UserListQueryImpl> {
    constructor() { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(query: UserListQueryImpl): Promise<UserListResponse> {
        try {

            if (!query?.payload?.page) {
                query.payload.page = 1
            }

            if (!query?.payload?.perPage) {
                query.payload.perPage = 10
            }
            const { page, perPage } = query?.payload
            const offset = (Number(page) - 1) * Number(perPage);
            const finalResponse: userListTypes = await this.getFilteredData({
                search: query?.payload?.search,
                perPage,
                offset
            })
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
    async getFilteredData(query: any): Promise<userListTypes> {
        try {
            let finalResponse;
            const userFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.USER
            })
            const userCollection = await userFB?.collection()
            const baseQuery = userCollection
                .where('isDeleted', '==', false)
                .where('isOtpVerified', '==', true)
                .where('role', '==', 60)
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
                        playerId: data.playerId,
                        username: data.username,
                        name: data.name,
                    };
                });

                return {
                    userData: finalResponse, count: totalCount
                };
            }

            // 🔍 If search exists, fetch more and filter in memory
            const searchSnapshot = await baseQuery.limit(1000).get(); // Adjust limit as needed

            const allMatchedUsers = searchSnapshot.docs
                .map(doc => {
                    const data = doc.data();
                    return {
                        id: doc.id,
                        playerId: data.playerId,
                        username: data.username,
                        name: data.name,
                        createdAt: data.createdAt,
                    };
                })
                .filter(user =>
                    user?.playerId?.toLowerCase().includes(query?.search?.toLowerCase()) ||
                    user?.username?.toLowerCase().includes(query?.search?.toLowerCase())
                );
            const totalCount = allMatchedUsers?.length;
            // Apply offset + pagination in memory
            finalResponse = allMatchedUsers
                .slice(Number(query?.offset), Number(query?.offset) + Number(query?.perPage))
                .map(user => ({
                    id: user?.id,
                    playerId: user?.playerId,
                    username: user?.username,
                    name: user?.name,
                }));

            return {
                userData: finalResponse, count: totalCount,
            };
        }
        catch (err) {
            Logger.error('Error occured inside the filtred function', err?.message)
        }
    }
}
