import { DynamicModule, Module } from '@nestjs/common';
import { AddEventSettingsService } from './add-event-settings.service';
import { AddEventSettingsController } from './add-event-settings.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [AddEventSettingsController],
  providers: [AddEventSettingsService, ...commandHandler],
})
export class RootAddEventSettingsModule {}

export class AddEventSettingsModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootAddEventSettingsModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
