import { DynamicModule, Module } from '@nestjs/common';
import { AssignBedgeToUserService } from './assign-bedge-to-user.service';
import { AssignBedgeToUserController } from './assign-bedge-to-user.controller';
import {
  CommonModule,
  CommonService,
  FirebaseConfigService,
} from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [AssignBedgeToUserController],
  providers: [
    AssignBedgeToUserService,
    ...commandHandler,
    FirebaseConfigService,
  ],
})
export class RootAssignBedgeToUserModule {}

export class AssignBedgeToUserModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootAssignBedgeToUserModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
