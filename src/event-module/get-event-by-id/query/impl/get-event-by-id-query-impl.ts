import { IQuery } from "@nestjs/cqrs";
import { getEventByIdTypes } from "../../types";

export class GetEventByIdQueryImpl implements IQuery {
    constructor(readonly payload: getEventByIdTypes) { }
}