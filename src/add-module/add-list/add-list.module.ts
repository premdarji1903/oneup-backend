import { DynamicModule, Module } from '@nestjs/common';
import { AddListService } from './add-list.service';
import { AddListController } from './add-list.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [AddListController],
  providers: [AddListService, ...queryHandler],
})
export class RootAddListModule {}

export class AddListModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootAddListModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
