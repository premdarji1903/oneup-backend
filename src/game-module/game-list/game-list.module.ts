import { DynamicModule, Module } from '@nestjs/common';
import { GameListService } from './game-list.service';
import { GameListController } from './game-list.controller';
import { queryHandler } from './query/handler';
import { CqrsModule } from '@nestjs/cqrs';
import { CommonModule, CommonService } from '@oneup/common';

@Module({
  imports: [CqrsModule],
  controllers: [GameListController],
  providers: [GameListService, ...queryHandler],
})
export class RootGameListModule {}

export class GameListModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGameListModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
