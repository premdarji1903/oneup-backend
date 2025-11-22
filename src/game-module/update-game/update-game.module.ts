import { DynamicModule, Module } from '@nestjs/common';
import { UpdateGameService } from './update-game.service';
import { UpdateGameController } from './update-game.controller';
import {
  CommonModule,
  CommonService,
  FirebaseConfigService,
} from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [UpdateGameController],
  providers: [UpdateGameService, ...commandHandler, FirebaseConfigService],
})
export class RootUpdateGameModule {}

export class UpdateGameModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootUpdateGameModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
