import { DynamicModule, Module } from '@nestjs/common';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';
import { GetAddByIdController } from './get-add-by-id.controller';
import { GetAddByIdService } from './get-add-by-id.service';

@Module({
  imports: [CqrsModule],
  controllers: [GetAddByIdController],
  providers: [GetAddByIdService, ...queryHandler],
})
export class RootGetAddByIdModule {}

export class GetAddByIdModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetAddByIdModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
