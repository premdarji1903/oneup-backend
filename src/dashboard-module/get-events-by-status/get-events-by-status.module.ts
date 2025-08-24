import { DynamicModule, Module } from '@nestjs/common';
import { GetEventsByStatusService } from './get-events-by-status.service';
import { GetEventsByStatusController } from './get-events-by-status.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [GetEventsByStatusController],
  providers: [GetEventsByStatusService, ...queryHandler],
})
export class RootGetEventsByStatusModule {}

export class GetEventsByStatusModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetEventsByStatusModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
