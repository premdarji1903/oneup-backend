import { IQuery } from "@nestjs/cqrs";
import { getSessionByIdtype } from "src/auth-module/get-session-by-id/types";

export class GetSessionByIdQueryImpl implements IQuery {
    constructor(readonly payload: getSessionByIdtype) { }
}