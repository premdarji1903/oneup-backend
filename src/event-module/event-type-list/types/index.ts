export type payloadType = {
    page?: number;
    perPage?: number,
    search?: string
}

export type EventTypeListResponse = {
    errors: string[],
    status: number,
    message: string,
    data: EventTypeListTypes
}

export type EventTypeListTypes = {
    count: number;
    EventTypeDetails: EventTypeDetails[]
}
export type EventTypeDetails = {
    eventTypeName: string,
    id: string,
}