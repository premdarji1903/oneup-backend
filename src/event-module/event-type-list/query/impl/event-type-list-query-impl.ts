import { IQuery } from "@nestjs/cqrs";
import { payloadType } from "../../types";

export class EventTypeListQueryImpl implements IQuery {
    constructor(readonly payload: payloadType) { }
}