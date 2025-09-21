import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { AddEventSettingRequestTypes } from './types';
import { AddEventSettingsCommandImpl } from './command/impl';

@Injectable()
export class AddEventSettingsService {
  constructor(private readonly commandBus: CommandBus) {}
  addEventSettings(payload: AddEventSettingRequestTypes) {
    return this.commandBus.execute(new AddEventSettingsCommandImpl(payload));
  }
}
