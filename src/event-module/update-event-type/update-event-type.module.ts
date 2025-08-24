import { DynamicModule, Module } from '@nestjs/common';
import { UpdateEventTypeService } from './update-event-type.service';
import { UpdateEventTypeController } from './update-event-type.controller';
import { commandHandler } from './command/handler';
import { CqrsModule } from '@nestjs/cqrs';
import { CommonModule, CommonService } from '@oneup/common';

@Module({
  imports: [CqrsModule],
  controllers: [UpdateEventTypeController],
  providers: [UpdateEventTypeService, ...commandHandler],
})
export class RootUpdateEventTypeModule {}

export class UpdateEventTypeModul {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootUpdateEventTypeModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
