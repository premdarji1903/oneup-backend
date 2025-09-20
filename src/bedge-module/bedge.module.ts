import { DynamicModule, Module } from '@nestjs/common';
import { UpdateBedgeModule } from './update-bedge/update-bedge.module';
import { BedgeListModule } from './bedge-list/bedge-list.module';
import { DeleteBedgeModule } from './delete-bedge/delete-bedge.module';
import { GetBedgeByIdModule } from './get-bedge-by-id/get-bedge-by-id.module';
import { CreateBedgeModule } from './create-bedge/create-bedge.module';
import { AssignBedgeToUserModule } from './assign-bedge-to-user/assign-bedge-to-user.module';
import { GetBedgesOfUsersModule } from './get-bedges-of-users/get-bedges-of-users.module';
import { ActiveBedgeModule } from './active-bedge/active-bedge.module';
import { RemoveBedgeFromUserModule } from './remove-bedge-from-user/remove-bedge-from-user.module';

@Module({})
export class RootBedgeModule {}

export class BedgeModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootBedgeModule,
      imports: [
        CreateBedgeModule.forRootAsync(),
        DeleteBedgeModule.forRootAsync(),
        UpdateBedgeModule.forRootAsync(),
        GetBedgeByIdModule.forRootAsync(),
        BedgeListModule.forRootAsync(),
        AssignBedgeToUserModule.forRootAsync(),
        GetBedgesOfUsersModule.forRootAsync(),
        ActiveBedgeModule.forRootAsync(),
        RemoveBedgeFromUserModule.forRootAsync(),
      ],
    };
  }
}
