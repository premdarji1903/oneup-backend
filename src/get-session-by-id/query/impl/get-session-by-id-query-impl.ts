import { IQuery } from "@nestjs/cqrs";
import { getSessionByIdtype } from "src/get-session-by-id/types";

export class GetSessionByIdQueryImpl implements IQuery {
    constructor(readonly payload: getSessionByIdtype) { }
}