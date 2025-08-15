import { Injectable } from '@nestjs/common';
import { payloadType } from './types';
import { QueryBus } from '@nestjs/cqrs';
import { GameListQueryImpl } from './query/impl';

@Injectable()
export class GameListService {
  constructor(private readonly queryBus: QueryBus) { }
  async getAllGames(payload: payloadType) {
    return this.queryBus.execute(new GameListQueryImpl(payload))
  }
}
