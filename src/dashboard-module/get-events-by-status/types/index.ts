export type getEventsbyStatusTypes = {
    eventTypeId: string,
    status: string
}

export type getEventStatusCountResponse = {
    errors: string[],
    status: number,
    message: string,
    data: events[] | []
}

export type events = {
    id: string,
    name: string,
    description: string
}

export enum statusEnum {
    COMPLETED = "Completed",
    ONGOING = "Ongoing",
    UPCOMING = "Upcoming"
}