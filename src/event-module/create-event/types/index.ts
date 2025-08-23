export type CreateEvent = {
    name: string
    description: string
    eventTypes: string[]
    games: string[]
    startDate: string;
    endDate: string;
}

export type CreateEventResponse = {
    data: string,
    errors: string[],
    status: number,
    message: string,
}
