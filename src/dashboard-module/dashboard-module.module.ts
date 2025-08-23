import { DynamicModule, Module } from '@nestjs/common';
import { GetEventStatusCountModule } from './get-event-status-count/get-event-status-count.module';
import { GetEventsByStatusModule } from './get-events-by-status/get-events-by-status.module';
import { UserRegistrationModule } from './user-registration/user-registration.module';

@Module({})
export class RootDashboardModule { }

export class DashboardModule {
    static async forRootAsync(): Promise<DynamicModule> {
        return {
            module: RootDashboardModule,
            imports: [GetEventStatusCountModule.forRootAsync(),
            GetEventsByStatusModule.forRootAsync(), UserRegistrationModule.forRootAsync()]
        }
    }
}