import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { HttpStatus } from '@nestjs/common';
import {
  collections,
  FirebaseConfigService,
  firebaseFunctionsTypes,
  oneup,
} from '@oneup/common';
import { UpdateBedgeCommandImpl } from '../impl';
import { updateBedgesResponse } from '../../types';

@CommandHandler(UpdateBedgeCommandImpl)
export class UpdateBedgeCommandHandler
  implements ICommandHandler<UpdateBedgeCommandImpl>
{
  constructor(private readonly firebaseConfigService: FirebaseConfigService) {}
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

      if (command?.payload?.logo && isBedgeExistOrNot?.image) {
        await this.firebaseConfigService.deleteFileByUrl(
          isBedgeExistOrNot?.image,
        );
      }
      let image = isBedgeExistOrNot?.image;
      if (command?.payload?.logo) {
        const newImage = await this.firebaseConfigService.uploadImage(
          command?.payload?.logo,
          'bedge-logo',
        );

        image = newImage;
      }

      // update the user details
      const BedgeUpdated = await BedgeFB?.update(bedgeId, {
        bedgeName,
        image,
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
