import { DynamicModule, Module } from '@nestjs/common';
import { EventTypeListService } from './event-type-list.service';
import { EventTypeListController } from './event-type-list.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [EventTypeListController],
  providers: [EventTypeListService, ...queryHandler],
  exports: [EventTypeListService],
})
export class RootEventTypeListModule {}

export class EventTypeListModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootEventTypeListModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
