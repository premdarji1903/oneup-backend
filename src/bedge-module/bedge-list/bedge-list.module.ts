import { DynamicModule, Module } from '@nestjs/common';
import { BedgeListService } from './bedge-list.service';
import { BedgeListController } from './bedge-list.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [BedgeListController],
  providers: [BedgeListService, ...queryHandler],
})
export class RootBedgeListModule {}

export class BedgeListModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootBedgeListModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
