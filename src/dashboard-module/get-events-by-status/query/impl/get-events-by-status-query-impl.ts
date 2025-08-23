import { IQuery } from "@nestjs/cqrs";
import { getEventsbyStatusTypes } from "../../types";

export class GetEventsByStatusQueryImpl implements IQuery {
    constructor(readonly payload: getEventsbyStatusTypes) { }
}