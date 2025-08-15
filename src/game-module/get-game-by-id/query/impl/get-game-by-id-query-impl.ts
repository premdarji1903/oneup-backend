import { IQuery } from "@nestjs/cqrs";
import { getGameByIdTypes } from "../../types";

export class GetGameByIdQueryImpl implements IQuery {
    constructor(readonly payload: getGameByIdTypes) { }
}