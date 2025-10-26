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
      if (command?.payload?.addId) {
        const { addId, addName, addDescription } = command?.payload;
        const AddFB: firebaseFunctionsTypes = await this.fb({
          collectionName: collections.ADD,
        });

        const isAddExistOrNot = await AddFB.get(addId);

        if (!isAddExistOrNot || isAddExistOrNot?.isDeleted) {
          return {
            errors: [],
            status: HttpStatus.CONFLICT,
            message: 'Add Not Exist',
          };
        }
        // update the user details
        const AddUpdated = await AddFB?.update(addId, {
          addName,
          addDescription,
        });

        if (!AddUpdated) {
          return {
            errors: [],
            status: HttpStatus.CONFLICT,
            message: 'Add Not Updated',
          };
        }

        return {
          errors: [],
          status: HttpStatus.OK,
          message: 'Add Updated',
        };
      } else {
        const AddFB: firebaseFunctionsTypes = await this.fb({
          collectionName: collections.ADD,
        });
        const addCreated = await AddFB?.create(command?.payload);

        if (!addCreated) {
          return {
            errors: [],
            status: HttpStatus.CONFLICT,
            message: 'Add Not Updated',
          };
        }
      }

      return {
        errors: [],
        status: HttpStatus.OK,
        message: 'Add Updated SuccessFully',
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
