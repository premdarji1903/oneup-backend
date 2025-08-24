import { DynamicModule, Module } from '@nestjs/common';
import { UserListService } from './user-list.service';
import { UserListController } from './user-list.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandler } from './query/handler';

@Module({
  imports: [CqrsModule],
  controllers: [UserListController],
  providers: [UserListService, ...queryHandler],
})
export class RootUserListModule {}

export class UserListModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootUserListModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
