export type getEventTypeByIdTypes = {
    id: string
}
export type getEventTypeByIdResponse = {
    errors: string[],
    status: number,
    message: string,
    data: EventTypeDetails
}

export type EventTypeDetails = {
    id: string,
    eventTypeName: string,
}