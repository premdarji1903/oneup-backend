import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { HttpStatus } from '@nestjs/common';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { UpdateAddCommandImpl } from '../impl';
import { updateAddsResponse } from '../../types';

@CommandHandler(UpdateAddCommandImpl)
export class UpdateAddCommandHandler
  implements ICommandHandler<UpdateAddCommandImpl>
{
  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }
  async execute(command: UpdateAddCommandImpl): Promise<updateAddsResponse> {
    try {
      if (command?.payload?.id) {
        const { id, addName, addDescription } = command?.payload;
        const AddFB: firebaseFunctionsTypes = await this.fb({
          collectionName: collections.ADD,
        });

        const isAddExistOrNot = await AddFB.get(id);

        if (!isAddExistOrNot || isAddExistOrNot?.isDeleted) {
          return {
            data: id,
            errors: [],
            status: HttpStatus.CONFLICT,
            message: 'Add Not Exist',
          };
        }
        // update the user details
        const AddUpdated = await AddFB?.update(id, {
          addName,
          addDescription,
        });
        if (!AddUpdated) {
          return {
            data: id,
            errors: [],
            status: HttpStatus.CONFLICT,
            message: 'Add Not Updated',
          };
        }

        return {
          data: id,
          errors: [],
          status: HttpStatus.OK,
          message: 'Add Updated',
        };
      } else {
        const AddFB: firebaseFunctionsTypes = await this.fb({
          collectionName: collections.ADD,
        });

        const addCollection: any = await AddFB.collection();

        let isAddExistOrNot = await addCollection
          .where('addName', '==', command?.payload?.addName)
          .get();

        isAddExistOrNot = isAddExistOrNot?.docs[0];

        if (isAddExistOrNot || isAddExistOrNot?.isDeleted) {
          return {
            data: '',
            errors: [],
            status: HttpStatus.CONFLICT,
            message: 'Add Already Exist',
          };
        }
        const addCreated = await AddFB?.create(command?.payload);

        if (!addCreated) {
          return {
            data: '',
            errors: [],
            status: HttpStatus.CONFLICT,
            message: 'Add Not Updated',
          };
        }
        return {
          data: addCreated?.id,
          errors: [],
          status: HttpStatus.OK,
          message: 'Add Updated SuccessFully',
        };
      }
    } catch (err) {
      return {
        data: '',
        errors: [err?.message],
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Server Error',
      };
    }
  }
}
