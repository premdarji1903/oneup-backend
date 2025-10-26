import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DeleteAddCommandImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { DeleteAddResponse } from '../../types';

@CommandHandler(DeleteAddCommandImpl)
export class DeleteAddCommandHandler
  implements ICommandHandler<DeleteAddCommandImpl>
{
  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }
  async execute(command: DeleteAddCommandImpl): Promise<DeleteAddResponse> {
    try {
      const { id } = command?.payload;
      if (!id) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Please Provide Add id',
        };
      }
      const AddFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.ADD,
      });

      // get user details
      const getAddDetails = await AddFB.get(id);
      if (!getAddDetails) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Add Not Found',
        };
      }

      // check if the Add is already deleted or not
      if (getAddDetails?.isDeleted) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Add Already Deleted',
        };
      }
      // update the user details
      const AddUpdated = await AddFB?.update(id, {
        isDeleted: true,
      });

      if (!AddUpdated) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Add Not Deleted',
        };
      }

      return {
        errors: [],
        status: HttpStatus.OK,
        message: 'Add Deleted SuccessFully',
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
