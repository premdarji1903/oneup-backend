export type payloadType = {
    type?: string;
    page?: number;
    perPage?: number,
    search?: string
}

export type GameListResponse = {
    errors: string[],
    status: number,
    message: string,
    data: GameListTypes
}

export type GameListTypes = {
    count: number;
    gameDetails: gameDetails[]
}
export type gameDetails = {
    name: string,
    id: string,
    description: string,
    logo: string,
    status: boolean
}