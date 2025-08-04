import { IQuery } from "@nestjs/cqrs";
import { payloadType } from "../../types";

export class UserListQueryImpl implements IQuery {
    constructor(readonly payload: payloadType) { }
}