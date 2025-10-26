import { DynamicModule, Module } from '@nestjs/common';
import { DeleteAddService } from './delete-add.service';
import { DeleteAddController } from './delete-add.controller';
import { commandHandler } from './command/handler';
import { CqrsModule } from '@nestjs/cqrs';
import { CommonModule, CommonService } from '@oneup/common';

@Module({
  imports: [CqrsModule],
  controllers: [DeleteAddController],
  providers: [DeleteAddService, ...commandHandler],
})
export class RootDeleteAddModule {}

export class DeleteAddModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootDeleteAddModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
