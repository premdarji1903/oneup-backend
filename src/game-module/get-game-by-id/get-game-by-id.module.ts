import { DynamicModule, Module } from '@nestjs/common';
import { GetGameByIdService } from './get-game-by-id.service';
import { GetGameByIdController } from './get-game-by-id.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [GetGameByIdController],
  providers: [GetGameByIdService, ...queryHandler],
})
export class RootGetGameByIdModule {}

export class GetGameByIdModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetGameByIdModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
