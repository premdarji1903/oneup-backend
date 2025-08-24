import { DynamicModule, Module } from '@nestjs/common';
import { CreateEventTypeService } from './create-event-type.service';
import { CreateEventTypeController } from './create-event-type.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [CreateEventTypeController],
  providers: [CreateEventTypeService, ...commandHandler],
})
export class RootCreateEventTypeModule {}

export class CreateEventTypeModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootCreateEventTypeModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
