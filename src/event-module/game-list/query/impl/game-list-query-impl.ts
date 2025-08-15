import { IQuery } from "@nestjs/cqrs";
import { payloadType } from "../../types";

export class GameListQueryImpl implements IQuery {
    constructor(readonly payload: payloadType) { }
}