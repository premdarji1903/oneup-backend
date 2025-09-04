import { DynamicModule, Module } from '@nestjs/common';
import { GetEventByIdService } from './get-event-by-id.service';
import { GetEventByIdController } from './get-event-by-id.controller';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';
import { CommonModule, CommonService } from '@oneup/common';

@Module({
  imports: [CqrsModule],
  controllers: [GetEventByIdController],
  providers: [GetEventByIdService, ...queryHandler],
  exports: [GetEventByIdService],
})
export class RootGetEventByIdModule {}

export class GetEventByIdModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetEventByIdModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
