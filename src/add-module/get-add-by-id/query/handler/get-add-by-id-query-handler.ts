import { ICommandHandler, QueryHandler } from '@nestjs/cqrs';
import { GetAddByIdQueryImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { AddDetails, getAddByIdResponse } from '../../types';

@QueryHandler(GetAddByIdQueryImpl)
export class GetAddByIdQueryHandler
  implements ICommandHandler<GetAddByIdQueryImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(query: GetAddByIdQueryImpl): Promise<getAddByIdResponse> {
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
      const AddFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.AD,
      });
      const AddData = await AddFb?.get(id);
      if (!AddData) {
        return {
          data: undefined,
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Add Not Found',
        };
      }
      if (AddData?.isDeleted) {
        return {
          data: undefined,
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Add Not Found',
        };
      }

      const { adName, adDescription, isActive, image } = AddData;
      const finalResponse: AddDetails = {
        adName,
        adDescription,
        id,
        isActive,
        image,
      };
      return {
        data: finalResponse,
        errors: [],
        status: HttpStatus.OK,
        message: 'Add Data Fetched successfully',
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
