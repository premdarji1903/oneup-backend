import { DynamicModule, Module } from '@nestjs/common';
import { CreateBedgeService } from './create-bedge.service';
import { CreateBedgeController } from './create-bedge.controller';
import {
  CommonModule,
  CommonService,
  FirebaseConfigService,
} from '@oneup/common';
import { commandHandler } from './command/handler';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [CqrsModule],
  controllers: [CreateBedgeController],
  providers: [CreateBedgeService, ...commandHandler, FirebaseConfigService],
})
export class RootCreateBedgeModule {}

export class CreateBedgeModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootCreateBedgeModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
