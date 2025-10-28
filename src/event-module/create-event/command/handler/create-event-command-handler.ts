import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  collections,
  FirebaseConfigService,
  firebaseFunctionsTypes,
  oneup,
} from '@oneup/common';
import { CreateEventCommandImpl } from '../impl';
import { HttpStatus } from '@nestjs/common';
import { CreateEventResponse } from '../../types';
import { SendEventNotificationService } from '../../send-event-notification/send-event-notification.service';

@CommandHandler(CreateEventCommandImpl)
export class CreateEventCommandhandler
  implements ICommandHandler<CreateEventCommandImpl>
{
  constructor(
    private readonly sendEventNotificationService: SendEventNotificationService,
    private readonly firebaseConfigService: FirebaseConfigService,
  ) {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(command: CreateEventCommandImpl): Promise<CreateEventResponse> {
    try {
      const { payload } = command;
      const eventFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENT,
      });
      const eventCollection = await eventFb.collection();
      let isEventExistOrNot = await eventCollection
        .where('name', '==', command?.payload?.name)
        .where('isDeleted', '==', false)
        .get();
      isEventExistOrNot = isEventExistOrNot?.docs[0]?.data();
      if (isEventExistOrNot) {
        return {
          data: '',
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Event is already exist',
        };
      }

      const finalPayload = {
        ...payload,
        name: payload?.name,
        description: payload?.description,
        startDate: payload?.startDate?.trim(),
        endDate: payload?.endDate?.trim(),
        registrationStartDate: payload?.registrationStartDate?.trim(),
        registrationEndDate: payload?.registrationEndDate?.trim(),
        isDeleted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        isShowName: false,
        isShowDescription: false,
        isShowStartDate: false,
        isShowEndDate: false,
        isShowRegistrationStartDate: false,
        isShowRegistrationEndDate: false,
      };
      const savedEvent = await eventFb.create(finalPayload);
      if (!savedEvent) {
        return {
          data: '',
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Event is not created',
        };
      }
      await this.sendEventNotificationService.sendEmailToUsers(
        finalPayload?.name,
        finalPayload.startDate,
        finalPayload?.endDate,
      );

      await this.firebaseConfigService.sendNotification({
        type: collections.EVENT,
        title: '📢 New Event Announcement',
        body: `We’re thrilled to invite you to our upcoming event: ${payload?.name}`,
      });
      return {
        errors: [],
        status: HttpStatus.CREATED,
        data: savedEvent?.id,
        message: 'Event Created successfully',
      };
    } catch (err) {
      return {
        status: HttpStatus.CONFLICT,
        data: '',
        errors: [err?.message],
        message: `Server Error`,
      };
    }
  }
}
