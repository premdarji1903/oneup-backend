import { DynamicModule, Module } from '@nestjs/common';
import { ActiveBedgeService } from './active-bedge.service';
import { ActiveBedgeController } from './active-bedge.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [ActiveBedgeController],
  providers: [ActiveBedgeService, ...commandHandler],
})
export class RootActiveBedgeModule {}

export class ActiveBedgeModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootActiveBedgeModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
