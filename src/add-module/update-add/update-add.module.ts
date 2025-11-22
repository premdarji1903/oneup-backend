import { DynamicModule, Module } from '@nestjs/common';
import { UpdateAddService } from './update-add.service';
import { UpdateAddController } from './update-add.controller';
import { commandHandler } from './command/handler';
import { CqrsModule } from '@nestjs/cqrs';
import {
  CommonModule,
  CommonService,
  FirebaseConfigService,
} from '@oneup/common';

@Module({
  imports: [CqrsModule],
  controllers: [UpdateAddController],
  providers: [UpdateAddService, ...commandHandler, FirebaseConfigService],
})
export class RootUpdateAddModule {}

export class UpdateAddModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootUpdateAddModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
