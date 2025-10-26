import { DynamicModule, Module } from '@nestjs/common';
import { CreateAddService } from './create-add.service';
import { CreateAddController } from './create-add.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { commandHandler } from './command/handler';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [CqrsModule],
  controllers: [CreateAddController],
  providers: [CreateAddService, ...commandHandler],
})
export class RootCreateAddModule {}

export class CreateAddModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootCreateAddModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
