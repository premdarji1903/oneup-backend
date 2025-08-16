export type updateEvents = {
    eventId: string;
    EventName?: string;
}

export type updateEventsResponse = {
    errors: string[],
    status: number,
    message: string,
}