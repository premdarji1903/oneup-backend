import { DynamicModule, Module } from '@nestjs/common';
import { GetUserByIdService } from './get-user-by-id.service';
import { GetUserByIdController } from './get-user-by-id.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [GetUserByIdController],
  providers: [GetUserByIdService, ...queryHandler],
})
export class RootGetUserByIdModule {}

export class GetUserByIdModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetUserByIdModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
