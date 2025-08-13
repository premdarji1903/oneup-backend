export type logoutRequestType = {
    id: string
}

export type logoutResponsetype = {
    errors: string[],
    status: number,
    message: string,
}