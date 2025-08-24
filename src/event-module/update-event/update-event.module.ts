import { DynamicModule, Module } from '@nestjs/common';
import { UpdateEventService } from './update-event.service';
import { UpdateEventController } from './update-event.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [UpdateEventController],
  providers: [UpdateEventService, ...commandHandler],
})
export class RootUpdateEventModule {}

export class UpdateEventModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootUpdateEventModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
