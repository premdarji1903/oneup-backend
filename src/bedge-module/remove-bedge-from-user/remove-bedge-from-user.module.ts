import { DynamicModule, Module } from '@nestjs/common';
import { RemoveBedgeFromUserService } from './remove-bedge-from-user.service';
import { RemoveBedgeFromUserController } from './remove-bedge-from-user.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [RemoveBedgeFromUserController],
  providers: [RemoveBedgeFromUserService, ...commandHandler],
})
export class RootRemoveBedgeFromUserModule {}

export class RemoveBedgeFromUserModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootRemoveBedgeFromUserModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
