import { DynamicModule, Module } from '@nestjs/common';
import { DeleteBedgeService } from './delete-bedge.service';
import { DeleteBedgeController } from './delete-bedge.controller';
import { commandHandler } from './command/handler';
import { CqrsModule } from '@nestjs/cqrs';
import { CommonModule, CommonService } from '@oneup/common';

@Module({
  imports: [CqrsModule],
  controllers: [DeleteBedgeController],
  providers: [DeleteBedgeService, ...commandHandler],
})
export class RootDeleteBedgeModule {}

export class DeleteBedgeModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootDeleteBedgeModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
