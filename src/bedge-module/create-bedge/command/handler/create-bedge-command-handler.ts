import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  collections,
  FirebaseConfigService,
  firebaseFunctionsTypes,
  oneup,
} from '@oneup/common';
import { CreateBedgeCommandImpl } from '../impl';
import { HttpStatus } from '@nestjs/common';

@CommandHandler(CreateBedgeCommandImpl)
export class CreateBedgeCommandhandler
  implements ICommandHandler<CreateBedgeCommandImpl>
{
  constructor(private readonly firebaseConfigService: FirebaseConfigService) {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(command: CreateBedgeCommandImpl): Promise<any> {
    try {
      const { payload } = command;
      const BedgeFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.BEDGE,
      });
      const BedgeCollection = await BedgeFb.collection();
      let isBedgeExistOrNot = await BedgeCollection.where(
        'bedgeName',
        '==',
        payload?.bedgeName,
      )
        .where('isDeleted', '==', false)
        .get();
      isBedgeExistOrNot = isBedgeExistOrNot?.docs[0]?.data();
      if (isBedgeExistOrNot) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Bedge is already exist',
        };
      }

      const image = await this.firebaseConfigService.uploadImage(
        payload?.logo,
        'bedge-logo',
      );
      const finalPayload = {
        bedgeName: payload?.bedgeName?.trimStart(),
        isDeleted: false,
        image: image ?? '',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const savedBedge = await BedgeFb.create(finalPayload);
      if (!savedBedge) {
        return {
          data: '',
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Bedge is not created',
        };
      }

      return {
        errors: [],
        status: HttpStatus.CREATED,
        data: savedBedge?.id,
        message: 'Bedge Created successfully',
      };
    } catch (err) {
      return {
        status: HttpStatus.CONFLICT,
        data: '',
        errors: [err?.message],
        message: `Server Error`,
      };
    }
  }
}
