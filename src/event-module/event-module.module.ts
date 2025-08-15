import { DynamicModule, Module } from '@nestjs/common';
import { CreateGameModule } from './create-game/create-game.module';

@Module({
})
export class RootEventModule { }

export class EventModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootEventModule,
      imports: [CreateGameModule.forRootAsync()]
    }
  }
}