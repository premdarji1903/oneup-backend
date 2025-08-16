import { IQuery } from "@nestjs/cqrs";
import { payloadType } from "../../types";

export class EventListQueryImpl implements IQuery {
    constructor(readonly payload: payloadType) { }
}