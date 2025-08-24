import { DynamicModule, Module } from '@nestjs/common';
import { GetSessionByIdService } from './get-session-by-id.service';
import { GetSessionByIdController } from './get-session-by-id.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [GetSessionByIdController],
  providers: [GetSessionByIdService, ...queryHandler],
})
export class RootGetSessionByIdModule {}

export class GetSessionByIdModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetSessionByIdModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
