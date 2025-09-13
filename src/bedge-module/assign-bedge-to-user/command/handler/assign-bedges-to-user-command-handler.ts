import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus, Logger } from '@nestjs/common';
import { AssignBedgedToUserCommandImpl } from '../impl';
import {
  AssignBedgesToUserRequest,
  AssignBedgesToUserResponse,
} from '../../types';

@CommandHandler(AssignBedgedToUserCommandImpl)
export class AssignBedgedToUserCommandHandler
  implements ICommandHandler<AssignBedgedToUserCommandImpl>
{
  constructor() {}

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
          return {
            errors: [],
            status: HttpStatus.CONFLICT,
            message: `Bedge ${data} is Already Assing To The User ${payload?.userId}`,
          };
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
  async checkBedgesAlreadyExistOrnot(payload: AssignBedgesToUserRequest) {
    try {
      const { userId, bedges } = payload;
      const userBedgesFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER_BEDGES,
      });
      const userBedgesCollection = await userBedgesFb.collection();
      bedges.forEach(async (data) => {
        let checkIfBedgeAlreadyExist = await userBedgesCollection
          .where('userId', '==', userId)
          .where('bedgeId', '==', data)
          .where('isDeleted', '==', false);
        checkIfBedgeAlreadyExist = checkIfBedgeAlreadyExist?.docs?.map((data) =>
          data?.data(),
        );
        if (checkIfBedgeAlreadyExist?.length) {
          return true;
        }
        return false;
      });
    } catch (err) {
      Logger.error(
        'Error occured inside the checkBedgesAlreadyExistOrnot--->',
        err?.message,
      );
    }
  }
}
