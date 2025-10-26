import { DynamicModule, Module } from '@nestjs/common';
import { CreateAddModule } from './create-add/create-add.module';
import { AddListModule } from './add-list/add-list.module';
import { DeleteAddModule } from './delete-add/delete-add.module';
import { GetAddByIdModule } from './get-add-by-id/get-bedge-by-id.module';
import { UpdateAddModule } from './update-add/update-add.module';

@Module({})
export class RootAddModuleModule {}

export class AddModuleModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootAddModuleModule,
      imports: [
        CreateAddModule.forRootAsync(),
        AddListModule.forRootAsync(),
        DeleteAddModule.forRootAsync(),
        GetAddByIdModule.forRootAsync(),
        UpdateAddModule.forRootAsync(),
      ],
    };
  }
}
