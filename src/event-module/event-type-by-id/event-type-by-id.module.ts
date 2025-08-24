import { DynamicModule, Module } from '@nestjs/common';
import { EventTypeByIdService } from './event-type-by-id.service';
import { EventTypeByIdController } from './event-type-by-id.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [EventTypeByIdController],
  providers: [EventTypeByIdService, ...queryHandler],
})
export class RootEventTypeByIdModule {}

export class EventTypeByIdModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootEventTypeByIdModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
