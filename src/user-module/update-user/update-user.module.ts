import { DynamicModule, Module } from '@nestjs/common';
import { UpdateUserService } from './update-user.service';
import { UpdateUserController } from './update-user.controller';
import {
  CommonModule,
  CommonService,
  FirebaseConfigService,
} from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [UpdateUserController],
  providers: [UpdateUserService, ...commandHandler, FirebaseConfigService],
})
export class RootUpdateUserModule {}

export class UpdateUserModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootUpdateUserModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
