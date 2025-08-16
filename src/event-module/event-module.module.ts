import { DynamicModule, Module } from '@nestjs/common';
import { CreateEventTypeModule } from './create-event-type/create-event-type.module';
import { EventTypeListModule } from './event-type-list/event-type-list.module';
import { EventTypeByIdModule } from './event-type-by-id/event-type-by-id.module';
import { DeleteEventTypeModule } from './delete-event-type/delete-event-type.module';
import { UpdateEventTypeModul } from './update-event-type/update-event-type.module';

@Module({})
export class RootEventModule { }

export class EventModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootEventModule,
      imports: [CreateEventTypeModule.forRootAsync(), EventTypeListModule.forRootAsync(),
      UpdateEventTypeModul.forRootAsync(), DeleteEventTypeModule.forRootAsync(), EventTypeByIdModule.forRootAsync()]
    }
  }
}