import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  collections,
  FirebaseConfigService,
  firebaseFunctionsTypes,
  oneup,
} from '@oneup/common';
import { HttpStatus, Logger } from '@nestjs/common';
import { AssignBedgedToUserCommandImpl } from '../impl';
import { AssignBedgesToUserResponse } from '../../types';

@CommandHandler(AssignBedgedToUserCommandImpl)
export class AssignBedgedToUserCommandHandler
  implements ICommandHandler<AssignBedgedToUserCommandImpl>
{
  constructor(private readonly firebaseConfigService: FirebaseConfigService) {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(
    command: AssignBedgedToUserCommandImpl,
  ): Promise<AssignBedgesToUserResponse> {
    try {
      const { payload } = command;
      const userFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });
      const userData = await userFb?.get(payload?.userId);
      if (!userData) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'User Not Found',
        };
      }
      if (userData?.isDeleted) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'User Not Found',
        };
      }
      if (!userData?.isOtpVerified) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'User Does not Completed The Registration',
        };
      }

      for (const data of payload?.bedges) {
        const userBedgesFb: firebaseFunctionsTypes = await this.fb({
          collectionName: collections.USER_BEDGES,
        });
        const userBedgesCollection = await userBedgesFb.collection();
        let checkIfBedgeAlreadyExist = await userBedgesCollection
          .where('userId', '==', payload?.userId)
          .where('bedgeId', '==', data)
          .where('isDeleted', '==', false)
          .get();
        checkIfBedgeAlreadyExist = checkIfBedgeAlreadyExist?.docs?.map((data) =>
          data?.data(),
        );
        if (checkIfBedgeAlreadyExist?.length) {
          // return {
          //   errors: [],
          //   status: HttpStatus.CONFLICT,
          //   message: `Bedge ${data} is Already Assing To The User ${payload?.userId}`,
          // };
        } else {
          const userBedgePayload = {
            bedgeId: data,
            userId: payload?.userId,
            isActive: false,
            isDeleted: false,
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          const userBedgesFbs: firebaseFunctionsTypes = await this.fb({
            collectionName: collections.USER_BEDGES,
          });
          // store in the bedge user collection
          await userBedgesFbs.create(userBedgePayload);

          const getBedgeDetails = await this.getBedgeById(data);

          await this.firebaseConfigService.sendNotification({
            type: collections.BEDGE,
            userId: payload?.userId,
            title: '🏅 New Badge Earned!',
            body: `Congratulations! You've just been awarded the "${getBedgeDetails.bedgeName}" badge. Keep up the great work!`,
          });

          Logger.log(`Bedge ${data} Assing to the user `);
        }
      }
      return {
        errors: [],
        status: HttpStatus.CREATED,
        message: 'Bedge Created successfully',
      };
    } catch (err) {
      return {
        status: HttpStatus.CONFLICT,
        errors: [err?.message],
        message: `Server Error`,
      };
    }
  }

  async getBedgeById(bedgeId: string) {
    try {
      const bedgeFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.BEDGE,
      });
      const getBedgeDetails = await bedgeFB.get(bedgeId);
      return getBedgeDetails;
    } catch (err) {
      Logger.log('Error Occured While Fetching Bedge By Id -->', err?.message);
    }
  }
}
