import { DynamicModule, Module } from '@nestjs/common';
import { GetAddByIdService } from './get-Add-by-id.service';
import { GetAddByIdController } from './get-Add-by-id.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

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
