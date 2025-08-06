export type DeleteUserRequest = {
    id: string;
}

export type DeleteUserResponse = {
    errors: string[],
    status: number,
    message: string
}