import { ICommandHandler, QueryHandler } from '@nestjs/cqrs';
import { GetBedgesOfUsersQueryImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';

@QueryHandler(GetBedgesOfUsersQueryImpl)
export class GetBedgesOfUsersQueryHandler
  implements ICommandHandler<GetBedgesOfUsersQueryImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(query: GetBedgesOfUsersQueryImpl): Promise<any> {
    try {
      const userBedge: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER_BEDGES,
      });
      const userBedgeCollection = await userBedge.collection();
      let getUserBedgeData = await userBedgeCollection
        .where('userId', '==', query?.payload?.userId)
        .where('isDeleted', '==', false)
        .get();
      getUserBedgeData = getUserBedgeData?.docs?.map((data) => data?.data());

      if (!getUserBedgeData?.length) {
        return {
          data: null,
          errors: [],
          status: HttpStatus.OK,
          message: 'Bedge Data Not Found',
        };
      }
      const bedgeDetails = await Promise.all(
        getUserBedgeData.map(async (data: any) => {
          const bedge: firebaseFunctionsTypes = await this.fb({
            collectionName: collections.BEDGE,
          });

          const getBedge = await bedge.get(data?.bedgeId);
          if (!getBedge?.isDeleted) {
            return {
              bedgeId: getBedge?.id,
              bedgeName: getBedge?.bedgeName,
              isActive: data?.isActive,
              image: getBedge?.image,
            };
          }
        }),
      );

      return {
        data: bedgeDetails?.filter(Boolean),
        errors: [],
        status: HttpStatus.OK,
        message: 'Bedge Data Fetched successfully',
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
}
