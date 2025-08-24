import { DynamicModule, Module } from '@nestjs/common';
import { UpdateUserModule } from './update-user/update-user.module';
import { GetUserByIdModule } from './get-user-by-id/get-user-by-id.module';
import { UserListModule } from './user-list/user-list.module';
import { DeleteUserModule } from './delete-user/delete-user.module';

@Module({})
export class RootUserModule {}

export class UserModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootUserModule,
      imports: [
        UpdateUserModule.forRootAsync(),
        GetUserByIdModule.forRootAsync(),
        UserListModule.forRootAsync(),
        DeleteUserModule.forRootAsync(),
      ],
    };
  }
}
