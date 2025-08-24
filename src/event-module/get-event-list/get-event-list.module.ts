import { DynamicModule, Module } from '@nestjs/common';
import { EventListService } from './get-event-list.service';
import { EventListController } from './get-event-list.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [EventListController],
  providers: [EventListService, ...queryHandler],
})
export class RootEventListModule {}

export class EventListModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootEventListModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
