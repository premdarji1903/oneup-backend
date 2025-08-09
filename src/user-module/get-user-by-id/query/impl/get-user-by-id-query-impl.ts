import { IQuery } from "@nestjs/cqrs";
import { getUserByIdTypes } from "../../types";

export class GetUserByIdQueryImpl implements IQuery {
    constructor(readonly payload: getUserByIdTypes) { }
}