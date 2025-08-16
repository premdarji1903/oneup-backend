export type CreateEvent = {
    name: string
    description: string
    eventTypes: string[]
    games: string[]
    date: string;
}

export type CreateEventResponse = {
    data: string,
    errors: string[],
    status: number,
    message: string,
}
