import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { AddEventSettingsCommandImpl } from '../impl';
import { HttpStatus } from '@nestjs/common';
import { AddEventSettingResponse } from '../../types';

@CommandHandler(AddEventSettingsCommandImpl)
export class AddEventSettingsCommandHandler
  implements ICommandHandler<AddEventSettingsCommandImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(
    command: AddEventSettingsCommandImpl,
  ): Promise<AddEventSettingResponse> {
    try {
      const { payload } = command;
      const eventId = payload?.id;
      delete payload.id;

      const eventFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENT,
      });
      const isEventExistOrNot = await eventFb.get(eventId);
      if (!isEventExistOrNot || isEventExistOrNot?.isDeleted) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Event not Found',
        };
      }

      const eventsFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENT,
      });
      await eventsFb.update(eventId, { ...payload });
      return {
        errors: [],
        status: HttpStatus.OK,
        message: 'Event Settings Updated successfully',
      };
    } catch (err) {
      return {
        status: HttpStatus.CONFLICT,
        errors: [err?.message],
        message: `Server Error`,
      };
    }
  }
}
