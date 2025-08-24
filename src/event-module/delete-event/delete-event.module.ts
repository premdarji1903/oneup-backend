import { DynamicModule, Module } from '@nestjs/common';
import { DeleteEventService } from './delete-event.service';
import { DeleteEventController } from './delete-event.controller';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';
import { CommonModule, CommonService } from '@oneup/common';

@Module({
  imports: [CqrsModule],
  controllers: [DeleteEventController],
  providers: [DeleteEventService, ...commandHandler],
})
export class RootDeleteEventModule {}

export class DeleteEventModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootDeleteEventModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
