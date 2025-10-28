import { DynamicModule, Module } from '@nestjs/common';
import { GetUserEventsService } from './get-user-events.service';
import { GetUserEventsController } from './get-user-events.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';
import { GetEventByIdModule } from 'src/event-module/get-event-by-id/get-event-by-id.module';
import { GetEventByIdService } from 'src/event-module/get-event-by-id/get-event-by-id.service';

@Module({
  imports: [CqrsModule],
  controllers: [GetUserEventsController],
  providers: [GetUserEventsService, ...queryHandler, GetEventByIdService],
  exports: [GetUserEventsService],
})
export class RootGetUserEventsModule {}

export class GetUserEventsModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetUserEventsModule,
      imports: [CommonModule.forRootAsync(), GetEventByIdModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
