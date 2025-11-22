import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DeleteBedgeCommandImpl } from '../impl';
import {
  collections,
  FirebaseConfigService,
  firebaseFunctionsTypes,
  oneup,
} from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { DeleteBedgeResponse } from '../../types';

@CommandHandler(DeleteBedgeCommandImpl)
export class DeleteBedgeCommandHandler
  implements ICommandHandler<DeleteBedgeCommandImpl>
{
  constructor(private readonly firebaseConfigService: FirebaseConfigService) {}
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
      await this.firebaseConfigService.deleteFileByUrl(getBedgeDetails?.image);

      const BedgeUpdated = await BedgeFB?.delete(id);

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
