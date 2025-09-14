import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { ActiveBedgeCommandImpl } from '../impl';
import { ActiveBedgeReponseType } from '../../types';

@CommandHandler(ActiveBedgeCommandImpl)
export class ActiveBedgeCommandHandler
  implements ICommandHandler<ActiveBedgeCommandImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(
    command: ActiveBedgeCommandImpl,
  ): Promise<ActiveBedgeReponseType> {
    try {
      const { payload } = command;
      const { request, ...rest } = payload;
      const userId = request?.user?.userId;

      const userBedgeFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER_BEDGES,
      });
      const userBedgeCollection = await userBedgeFb.collection();

      let isAlreadyExist = await userBedgeCollection
        .where('userId', '==', userId)
        .where('bedgeId', '==', rest?.bedgeId)
        .where('isDeleted', '==', false)
        .get();

      isAlreadyExist = isAlreadyExist?.docs[0];
      isAlreadyExist = { id: isAlreadyExist?.id, ...isAlreadyExist?.data() };

      if (!isAlreadyExist) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: `Bedge Not Found`,
        };
      }

      if (isAlreadyExist?.isActive === rest?.isActive) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: `Bedge Already ${rest?.isActive}`,
        };
      }

      const userBedgeFbs: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER_BEDGES,
      });

      await userBedgeFbs.update(isAlreadyExist?.id, {
        isActive: rest?.isActive,
      });

      return {
        errors: [],
        status: HttpStatus.OK,
        message: 'Bedge Updated successfully',
      };
    } catch (err) {
      return {
        status: HttpStatus.CONFLICT,
        errors: [err?.message],
        message: `Server Error`,
      };
    }
  }
}
