import { DynamicModule, Module } from '@nestjs/common';
import { GetEventStatusCountService } from './get-event-status-count.service';
import { GetEventStatusCountController } from './get-event-status-count.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [GetEventStatusCountController],
  providers: [GetEventStatusCountService, ...queryHandler],
})
export class RootGetEventStatusCountModule {}

export class GetEventStatusCountModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetEventStatusCountModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
