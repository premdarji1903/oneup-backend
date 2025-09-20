import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { RemoveBedgeFromUserCommandImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { RemoveBedgeFromUserResponse } from '../../types';

@CommandHandler(RemoveBedgeFromUserCommandImpl)
export class RemoveBedgeFromUserCommandHandler
  implements ICommandHandler<RemoveBedgeFromUserCommandImpl>
{
  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }
  async execute(
    command: RemoveBedgeFromUserCommandImpl,
  ): Promise<RemoveBedgeFromUserResponse> {
    try {
      const { bedgeId, userId } = command?.payload;
      const userFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });
      const getUserDetails = await userFb.get(userId);
      if (!getUserDetails) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'User Not Found',
        };
      }

      // check if the Bedge is already deleted or not
      if (getUserDetails?.isDeleted) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Bedge is Deleted',
        };
      }

      const BedgeFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.BEDGE,
      });

      // get user details
      const getBedgeDetails = await BedgeFB.get(bedgeId);
      if (!getBedgeDetails) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Bedge Not Found',
        };
      }

      // check if the Bedge is already deleted or not
      if (getBedgeDetails?.isDeleted) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Bedge is Deleted',
        };
      }

      const bedgeUserFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER_BEDGES,
      });

      const bedgeUserCollection = await bedgeUserFb.collection();
      let getAssignBedgeDetails = await bedgeUserCollection
        .where('userId', '==', userId)
        .where('bedgeId', '==', bedgeId)
        .where('isDeleted', '==', false)
        .get();

      getAssignBedgeDetails = {
        id: getAssignBedgeDetails?.docs[0]?.id ?? '',
        ...getAssignBedgeDetails?.docs[0]?.data(),
      };
      if (getAssignBedgeDetails?.id === '') {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Assign Bedge Not Found',
        };
      }

      const bedgeUsersFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER_BEDGES,
      });

      await bedgeUsersFb.update(getAssignBedgeDetails?.id, { isDeleted: true });

      return {
        errors: [],
        status: HttpStatus.OK,
        message: 'Bedge Deleted SuccessFully',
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
