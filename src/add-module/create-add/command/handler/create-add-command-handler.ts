import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { CreateAddCommandImpl } from '../impl';
import { HttpStatus } from '@nestjs/common';

@CommandHandler(CreateAddCommandImpl)
export class CreateAddCommandhandler
  implements ICommandHandler<CreateAddCommandImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(command: CreateAddCommandImpl): Promise<any> {
    try {
      const { payload } = command;
      const AddFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.ADD,
      });
      const AddCollection = await AddFb.collection();
      let isAddExistOrNot = await AddCollection.where(
        'addName',
        '==',
        payload?.addName,
      )
        .where('isDeleted', '==', false)
        .get();
      isAddExistOrNot = isAddExistOrNot?.docs[0]?.data();
      if (isAddExistOrNot) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Add is already exist',
        };
      }

      const finalPayload = {
        addName: payload?.addName?.trimStart(),
        addDescription: payload?.addDescription?.trimStart(),
        isDeleted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const savedAdd = await AddFb.create(finalPayload);
      if (!savedAdd) {
        return {
          data: '',
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Add is not created',
        };
      }

      return {
        errors: [],
        status: HttpStatus.CREATED,
        data: savedAdd?.id,
        message: 'Add Created successfully',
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
