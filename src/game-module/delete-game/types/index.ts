export type DeleteGameRequest = {
    id: string
}

export type DeleteGameResponse = {
    errors: string[],
    status: number,
    message: string
}