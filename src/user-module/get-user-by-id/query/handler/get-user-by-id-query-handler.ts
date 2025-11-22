import { ICommandHandler, QueryHandler } from '@nestjs/cqrs';
import { GetUserByIdQueryImpl } from '../impl';
import {
  collections,
  firebaseFunctionsTypes,
  oneup,
  RoleEnum,
} from '@oneup/common';
import { HttpStatus, Logger } from '@nestjs/common';
import { getUserByIdResponse, userDetails } from '../../types';

@QueryHandler(GetUserByIdQueryImpl)
export class GetUserByIdQueryHandler
  implements ICommandHandler<GetUserByIdQueryImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(query: GetUserByIdQueryImpl): Promise<getUserByIdResponse> {
    try {
      if (!query?.payload?.id) {
        return {
          data: undefined,
          status: HttpStatus.CONFLICT,
          errors: [],
          message: `Please Provide User id`,
        };
      }
      const { id } = query?.payload;
      const userFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });
      const userData = await userFb?.get(id);
      if (!userData) {
        return {
          data: undefined,
          errors: [],
          status: HttpStatus.OK,
          message: 'User Not Found',
        };
      }
      if (userData?.isDeleted) {
        return {
          data: undefined,
          errors: [],
          status: HttpStatus.OK,
          message: 'User Not Found',
        };
      }
      if (!userData?.isOtpVerified) {
        return {
          data: undefined,
          errors: [],
          status: HttpStatus.OK,
          message: 'User Does not Completed The Registration',
        };
      }
      const { dob, userName, playerId, name, address, email, role, image } =
        userData;
      let finalResponse: userDetails = {
        dob,
        userName,
        playerId,
        name,
        address,
        email,
        id,
        role: role === RoleEnum?.ADMIN ? 'ADMIN' : 'USER',
        image,
      };

      if (finalResponse?.role === 'USER') {
        finalResponse = {
          ...finalResponse,
          bedgeDetails: { ...(await this.getUserActiveBedge(id)) },
        };
      }
      return {
        data: finalResponse,
        errors: [],
        status: HttpStatus.OK,
        message: 'User Data Fetched successfully',
      };
    } catch (err) {
      return {
        data: undefined,
        status: HttpStatus.CONFLICT,
        errors: [err?.message],
        message: `Server Error`,
      };
    }
  }
  async getUserActiveBedge(userId: string) {
    try {
      const userBedgeFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER_BEDGES,
      });
      const userBedgeCollection = await userBedgeFb.collection();
      let getUserBedgeDetails = await userBedgeCollection
        .where('userId', '==', userId)
        .where('isActive', '==', true)
        .where('isDeleted', '==', false)
        .get();
      getUserBedgeDetails = getUserBedgeDetails
        ? getUserBedgeDetails?.docs[0]?.data()
        : undefined;
      if (!getUserBedgeDetails) {
        return {
          bedgeName: '',
          bedgeId: '',
          isActive: false,
          image: '',
        };
      }
      const bedge: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.BEDGE,
      });
      const getBedgeData = await bedge.get(getUserBedgeDetails?.bedgeId);
      if (getBedgeData?.isDeleted) {
        return {
          bedgeName: '',
          bedgeId: '',
          isActive: false,
        };
      }
      return {
        bedgeName: getBedgeData?.bedgeName,
        bedgeId: getUserBedgeDetails?.bedgeId,
        isActive: getUserBedgeDetails?.isActive,
        image: getBedgeData?.image || '',
      };
    } catch (err) {
      Logger.error(
        'Error occured inside the getUserActiveBedge --->',
        err?.message,
      );
    }
  }
}
