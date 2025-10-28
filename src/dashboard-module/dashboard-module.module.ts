import { DynamicModule, Module } from '@nestjs/common';
import { GetEventStatusCountModule } from './get-event-status-count/get-event-status-count.module';
import { GetEventsByStatusModule } from './get-events-by-status/get-events-by-status.module';
import { UserRegistrationModule } from './user-registration/user-registration.module';
import { GetUserEventsModule } from './get-user-events/get-user-events.module';
import { EventModule } from 'src/event-module/event-module.module';
import { GetUserDashboardModule } from './get-user-dashboard/get-user-dashboard.module';

@Module({})
export class RootDashboardModule {}

export class DashboardModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootDashboardModule,
      imports: [
        EventModule.forRootAsync(),
        GetEventStatusCountModule.forRootAsync(),
        GetEventsByStatusModule.forRootAsync(),
        UserRegistrationModule.forRootAsync(),
        GetUserEventsModule.forRootAsync(),
        GetUserDashboardModule.forRootAsync(),
      ],
    };
  }
}
