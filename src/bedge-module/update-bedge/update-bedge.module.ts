import { DynamicModule, Module } from '@nestjs/common';
import { UpdateBedgeService } from './update-bedge.service';
import { UpdateBedgeController } from './update-bedge.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [UpdateBedgeController],
  providers: [UpdateBedgeService, ...commandHandler],
})
export class RootUpdateBedgeModule {}

export class UpdateBedgeModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootUpdateBedgeModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
