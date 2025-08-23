export type getEventStatusCountTypes = {
    eventTypeId: string
}

export type getEventStatusCountResponse = {
    errors: string[],
    status: number,
    message: string,
    data: countTypes
}

export type countTypes = {
    Completed: number;
    Ongoing: number;
    Upcoming: number;
}

export enum statusEnum {
    COMPLETED = "Completed",
    ONGOING = "Ongoing",
    UPCOMING = "Upcoming"
}