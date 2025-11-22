import { ICommandHandler, QueryHandler } from '@nestjs/cqrs';
import { GetBedgeByIdQueryImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { BedgeDetails, getBedgeByIdResponse } from '../../types';

@QueryHandler(GetBedgeByIdQueryImpl)
export class GetBedgeByIdQueryHandler
  implements ICommandHandler<GetBedgeByIdQueryImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(query: GetBedgeByIdQueryImpl): Promise<getBedgeByIdResponse> {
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
      const BedgeFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.BEDGE,
      });
      const BedgeData = await BedgeFb?.get(id);
      if (!BedgeData) {
        return {
          data: undefined,
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Bedge Not Found',
        };
      }
      if (BedgeData?.isDeleted) {
        return {
          data: undefined,
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Bedge Not Found',
        };
      }

      const { bedgeName, image = '' } = BedgeData;
      const finalResponse: BedgeDetails = {
        bedgeName,
        id,
        image,
      };
      return {
        data: finalResponse,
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
