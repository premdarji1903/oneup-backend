import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UserRegistrationCommandImpl } from '../impl';
import {
  collections,
  firebaseFunctionsTypes,
  oneup,
  RoleEnum,
} from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { UserRegistrationResponse } from '../../types';

@CommandHandler(UserRegistrationCommandImpl)
export class UserRegistrationCommandhandler
  implements ICommandHandler<UserRegistrationCommandImpl>
{
  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }
  async execute(
    command: UserRegistrationCommandImpl,
  ): Promise<UserRegistrationResponse> {
    try {
      const { eventId, request } = command?.payload;
      const userDetails = request?.user;

      // check if the admin is login or not
      if (userDetails?.role === RoleEnum.ADMIN) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'You Can Not Registered a Event',
        };
      }

      // check if the event exist pr not
      const eventFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENT,
      });
      const getEventDetails = await eventFB.get(eventId);

      if (getEventDetails?.isDeleted) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Event Is Deleted',
        };
      }

      const eventRegistrationFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENT_REGISTRATION,
      });
      const eventRegistrationCollection =
        await eventRegistrationFB.collection();
      const checkIsUserAlreadyRegistered = await eventRegistrationCollection
        .where('userId', '==', userDetails?.userId)
        .where('eventId', '==', eventId)
        .where('isDeleted', '==', false)
        .get();

      if (checkIsUserAlreadyRegistered?.docs?.length) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'User Already Registered This Event',
        };
      }
      const finalPayload = {
        userId: userDetails?.userId,
        eventId,
        isDeleted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const eventRegistrationFBS: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENT_REGISTRATION,
      });
      const savedUserEventRegistration = await eventRegistrationFBS.create({
        ...finalPayload,
      });

      if (!savedUserEventRegistration) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'User Not Registered SuccessFully',
        };
      }
      return {
        errors: [],
        status: HttpStatus.OK,
        message: 'User Registered SuccessFully',
      };
    } catch (err) {
      return {
        errors: [err?.message],
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Server Error',
      };
    }
  }
}
