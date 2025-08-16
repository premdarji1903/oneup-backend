export type updateEventTypes = {
    eventTypeId: string;
    eventTypeName?: string;
}

export type updateEventTypesResponse = {
    errors: string[],
    status: number,
    message: string,
}