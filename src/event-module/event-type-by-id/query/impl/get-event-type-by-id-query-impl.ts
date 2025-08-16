import { IQuery } from "@nestjs/cqrs";
import { getEventTypeByIdTypes } from "../../types";

export class GetEventTypeByIdQueryImpl implements IQuery {
    constructor(readonly payload: getEventTypeByIdTypes) { }
}