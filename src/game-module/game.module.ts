import { DynamicModule, Module } from '@nestjs/common';
import { CreateGameModule } from './create-game/create-game.module';
import { GameListModule } from './game-list/game-list.module';
import { GetGameByIdModule } from './get-game-by-id/get-game-by-id.module';
import { DeleteGameModule } from './delete-game/delete-game.module';
import { UpdateGameModule } from './update-game/update-game.module';

@Module({})
export class RootGameModule {}

export class GameModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGameModule,
      imports: [
        CreateGameModule.forRootAsync(),
        GameListModule.forRootAsync(),
        GetGameByIdModule.forRootAsync(),
        DeleteGameModule.forRootAsync(),
        UpdateGameModule.forRootAsync(),
      ],
    };
  }
}
