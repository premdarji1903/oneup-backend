import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DeleteBedgeCommandImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { DeleteBedgeResponse } from '../../types';

@CommandHandler(DeleteBedgeCommandImpl)
export class DeleteBedgeCommandHandler
  implements ICommandHandler<DeleteBedgeCommandImpl>
{
  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }
  async execute(command: DeleteBedgeCommandImpl): Promise<DeleteBedgeResponse> {
    try {
      const { id } = command?.payload;
      if (!id) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Please Provide Bedge id',
        };
      }
      const BedgeFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.BEDGE,
      });

      // get user details
      const getBedgeDetails = await BedgeFB.get(id);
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
          message: 'Bedge Already Deleted',
        };
      }
      // update the user details
      const BedgeUpdated = await BedgeFB?.update(id, {
        isDeleted: true,
      });

      if (!BedgeUpdated) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Bedge Not Deleted',
        };
      }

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
