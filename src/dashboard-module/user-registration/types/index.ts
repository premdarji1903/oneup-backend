import { Request } from "express"

export type UserRegistrationRequest = {
    request: Request | any,
    eventId: string
}

export type UserRegistrationResponse = {
    errors: string[],
    status: number,
    message: string,
}