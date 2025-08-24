import { DynamicModule, Module } from '@nestjs/common';
import { CreateEventService } from './create-event.service';
import { CreateEventController } from './create-event.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';
import { SendEventNotificationService } from './send-event-notification/send-event-notification.service';

@Module({
  imports: [CqrsModule],
  controllers: [CreateEventController],
  providers: [
    CreateEventService,
    ...commandHandler,
    SendEventNotificationService,
  ],
})
export class RootCreateEventModule {}

export class CreateEventModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootCreateEventModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
