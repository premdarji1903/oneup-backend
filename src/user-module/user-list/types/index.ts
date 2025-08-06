export type payloadType = {
    page?: number;
    perPage?: number,
    search?: string
}

export type UserListResponse = {
    errors: string[],
    status: number,
    message: string,
    data: userListTypes
}

export type userListTypes = {
    count: number;
    userData: userDetails[]
}
export type userDetails = {
    userName: string,
    playerId: string,
    name: string,
    id: string,
}