import { DynamicModule, Module } from '@nestjs/common';
import { CreateGameService } from './create-game.service';
import { CreateGameController } from './create-game.controller';
import {
  CommonModule,
  CommonService,
  FirebaseConfigService,
} from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [CreateGameController],
  providers: [CreateGameService, ...commandHandler, FirebaseConfigService],
})
export class RootCreateGameModule {}

export class CreateGameModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootCreateGameModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
