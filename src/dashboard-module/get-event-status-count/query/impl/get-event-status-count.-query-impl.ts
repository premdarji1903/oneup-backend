import { IQuery } from "@nestjs/cqrs";
import { getEventStatusCountTypes } from "../../types";

export class GetEventStatusCountQueryImpl implements IQuery {
    constructor(readonly payload: getEventStatusCountTypes) { }
}