import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { HttpStatus, Logger } from '@nestjs/common';
import {
  collections,
  FirebaseConfigService,
  firebaseFunctionsTypes,
  oneup,
} from '@oneup/common';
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
  constructor(private readonly firebaseConfigService: FirebaseConfigService) {}
  async execute(command: UpdateAddCommandImpl): Promise<updateAddsResponse> {
    try {
      if (command?.payload?.id) {
        const { id, adName, adDescription, isActive } = command?.payload;
        const AddFB: firebaseFunctionsTypes = await this.fb({
          collectionName: collections.AD,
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

        let oldImage = isAddExistOrNot?.image;

        if (command?.payload?.image && oldImage) {
          await this.firebaseConfigService.deleteFileByUrl(oldImage);

          oldImage = await this.firebaseConfigService.uploadImage(
            command?.payload?.image,
            'ads',
          );
        }
        // check if Ad Deleted Or Not

        if (adName === '' && adDescription === '' && isActive === '') {
          return await this.deleteAd(id);
        }
        // update the user details
        const AddUpdated = await AddFB?.update(id, {
          adName,
          adDescription,
          image: oldImage,
          isActive: isActive?.trim() === 'false' ? false : true,
          updatedAt: new Date(),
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
          collectionName: collections.AD,
        });

        const addCollection: any = await AddFB.collection();

        let isAddExistOrNot = await addCollection
          .where('adName', '==', command?.payload?.adName)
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

        const isActive =
          command.payload.isActive?.trim() === 'false' ? false : true;
        const image = await this.firebaseConfigService.uploadImage(
          command?.payload?.image,
          'ads',
        );
        const addCreated = await AddFB?.create({
          ...command?.payload,
          image,
          isActive,
          createdAt: new Date(),
          updatedAt: new Date(),
        });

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

  async deleteAd(id: string): Promise<updateAddsResponse> {
    try {
      const AddFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.AD,
      });

      const isAddExistOrNot = await AddFB.delete(id);
      return {
        data: isAddExistOrNot?.id,
        errors: [],
        status: HttpStatus.OK,
        message: 'Add Deleted SuccessFully',
      };
    } catch (err) {
      Logger.error('Error deleting ad:', err);
    }
  }
}
