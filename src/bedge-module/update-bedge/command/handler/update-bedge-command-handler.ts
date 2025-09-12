import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { HttpStatus } from '@nestjs/common';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { UpdateBedgeCommandImpl } from '../impl';
import { updateBedgesResponse } from '../../types';

@CommandHandler(UpdateBedgeCommandImpl)
export class UpdateBedgeCommandHandler
  implements ICommandHandler<UpdateBedgeCommandImpl>
{
  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }
  async execute(
    command: UpdateBedgeCommandImpl,
  ): Promise<updateBedgesResponse> {
    try {
      const { bedgeId, bedgeName } = command?.payload;
      const BedgeFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.BEDGE,
      });

      const isBedgeExistOrNot = await BedgeFB.get(bedgeId);

      if (!isBedgeExistOrNot || isBedgeExistOrNot?.isDeleted) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Bedge Not Exist',
        };
      }
      // update the user details
      const BedgeUpdated = await BedgeFB?.update(bedgeId, {
        bedgeName,
      });

      if (!BedgeUpdated) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Bedge Not Updated',
        };
      }
      return {
        errors: [],
        status: HttpStatus.OK,
        message: 'Bedge Updated SuccessFully',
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
