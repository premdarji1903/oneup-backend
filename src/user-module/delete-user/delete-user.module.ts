import { DynamicModule, Module } from '@nestjs/common';
import { DeleteUserService } from './delete-user.service';
import { DeleteUserController } from './delete-user.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [DeleteUserController],
  providers: [DeleteUserService, ...commandHandler],
})
export class RootDeleteUserModule {}

export class DeleteUserModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootDeleteUserModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
