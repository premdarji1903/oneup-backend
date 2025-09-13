import { DynamicModule, Module } from '@nestjs/common';
import { GetBedgesOfUsersService } from './get-bedges-of-users.service';
import { GetBedgesOfUsersController } from './get-bedges-of-users.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [GetBedgesOfUsersController],
  providers: [GetBedgesOfUsersService, ...queryHandler],
})
export class RootGetBedgesOfUsersModule {}

export class GetBedgesOfUsersModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootGetBedgesOfUsersModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
