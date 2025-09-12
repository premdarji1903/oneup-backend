import { DynamicModule, Module } from '@nestjs/common';
import { GetBedgeByIdService } from './get-bedge-by-id.service';
import { GetBedgeByIdController } from './get-bedge-by-id.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [GetBedgeByIdController],
  providers: [GetBedgeByIdService, ...queryHandler],
})
export class RootGetBedgeByIdModule {}

export class GetBedgeByIdModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetBedgeByIdModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
