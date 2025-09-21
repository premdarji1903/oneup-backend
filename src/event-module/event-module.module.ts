import { DynamicModule, Module } from '@nestjs/common';
import { CreateEventTypeModule } from './create-event-type/create-event-type.module';
import { EventTypeListModule } from './event-type-list/event-type-list.module';
import { EventTypeByIdModule } from './event-type-by-id/event-type-by-id.module';
import { DeleteEventTypeModule } from './delete-event-type/delete-event-type.module';
import { UpdateEventTypeModul } from './update-event-type/update-event-type.module';
import { CreateEventModule } from './create-event/create-event.module';
import { GetEventByIdModule } from './get-event-by-id/get-event-by-id.module';
import { DeleteEventModule } from './delete-event/delete-event.module';
import { EventListModule } from './get-event-list/get-event-list.module';
import { UpdateEventModule } from './update-event/update-event.module';
import { AddEventSettingsModule } from './add-event-settings/add-event-settings.module';

@Module({})
export class RootEventModule {}

export class EventModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootEventModule,
      imports: [
        CreateEventTypeModule.forRootAsync(),
        EventTypeListModule.forRootAsync(),
        UpdateEventTypeModul.forRootAsync(),
        DeleteEventTypeModule.forRootAsync(),
        EventTypeByIdModule.forRootAsync(),
        CreateEventModule.forRootAsync(),
        GetEventByIdModule.forRootAsync(),
        DeleteEventModule.forRootAsync(),
        EventListModule.forRootAsync(),
        UpdateEventModule.forRootAsync(),
        AddEventSettingsModule.forRootAsync(),
      ],
    };
  }
}
