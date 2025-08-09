import { Injectable } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { GetUserByIdQueryImpl } from './query/impl';

@Injectable()
export class GetUserByIdService {
    constructor(private readonly queryBus: QueryBus) { }
    getUserByid(id: string) {
        return this.queryBus.execute(new GetUserByIdQueryImpl({ id }))
    }
}
