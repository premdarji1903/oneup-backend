export type DeleteEventRequest = {
    id: string
}

export type DeleteEventResponse = {
    errors: string[],
    status: number,
    message: string
}