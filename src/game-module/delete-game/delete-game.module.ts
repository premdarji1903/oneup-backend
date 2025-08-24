import { DynamicModule, Module } from '@nestjs/common';
import { DeleteGameService } from './delete-game.service';
import { DeleteGameController } from './delete-game.controller';
import { CqrsModule } from '@nestjs/cqrs';
import { CommonModule, CommonService } from '@oneup/common';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [DeleteGameController],
  providers: [DeleteGameService, ...commandHandler],
})
export class RootDeleteGameModule {}

export class DeleteGameModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootDeleteGameModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
