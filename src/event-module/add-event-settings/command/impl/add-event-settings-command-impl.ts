import { ICommand } from '@nestjs/cqrs';
import { AddEventSettingRequestTypes } from '../../types';

export class AddEventSettingsCommandImpl implements ICommand {
  constructor(readonly payload: AddEventSettingRequestTypes) {}
}
