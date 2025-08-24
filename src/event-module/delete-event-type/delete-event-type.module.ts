import { DynamicModule, Module } from '@nestjs/common';
import { DeleteEventTypeService } from './delete-event-type.service';
import { DeleteEventTypeController } from './delete-event-type.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [DeleteEventTypeController],
  providers: [DeleteEventTypeService, ...commandHandler],
})
export class RootDeleteEventTypeModule {}

export class DeleteEventTypeModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootDeleteEventTypeModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
