import { DynamicModule, Module } from '@nestjs/common';
import { GetUserDashboardService } from './get-user-dashboard.service';
import { GetUserDashboardController } from './get-user-dashboard.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';
import { EventTypeListModule } from '../../event-module/event-type-list/event-type-list.module';
import { EventTypeListService } from '../../event-module/event-type-list/event-type-list.service';
import { GetEventsByStatusModule } from '../get-events-by-status/get-events-by-status.module';
import { GetEventsByStatusService } from '../get-events-by-status/get-events-by-status.service';
import { GetUserEventsModule } from '../get-user-events/get-user-events.module';
import { GetUserEventsService } from '../get-user-events/get-user-events.service';

@Module({
  imports: [CqrsModule],
  controllers: [GetUserDashboardController],
  providers: [
    GetUserDashboardService,
    ...queryHandler,
    EventTypeListService,
    GetEventsByStatusService,
    GetUserEventsService,
  ],
})
export class RootGetUserDashboardModule {}

export class GetUserDashboardModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetUserDashboardModule,
      imports: [
        CommonModule.forRootAsync(),
        EventTypeListModule.forRootAsync(),
        GetEventsByStatusModule.forRootAsync(),
        GetUserEventsModule.forRootAsync(),
      ],
      providers: [CommonService],
    };
  }
}
