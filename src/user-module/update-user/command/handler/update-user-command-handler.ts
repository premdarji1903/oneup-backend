import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateUserCommandImpl } from '../impl';
import { upateUserResponse } from '../../types';
import { HttpStatus, Logger } from '@nestjs/common';
import {
  collections,
  FirebaseConfigService,
  firebaseFunctionsTypes,
  oneup,
} from '@oneup/common';
import * as bcrypt from 'bcryptjs';

@CommandHandler(UpdateUserCommandImpl)
export class UpdateUserCommandHandler
  implements ICommandHandler<UpdateUserCommandImpl>
{
  constructor(private readonly firebaseConfigService: FirebaseConfigService) {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }
  async execute(command: UpdateUserCommandImpl): Promise<upateUserResponse> {
    try {
      const { userId, ...rest } = command?.payload;
      let updatedData = { ...rest };
      if (rest?.idCard) {
        // first remove the idCard from the user and bucket and then add new image
        const newIdCardUrl = await this.removeAndReturnNewImage(
          userId,
          rest?.idCard,
        );
        updatedData = {
          ...updatedData,
          image: newIdCardUrl,
        };
      }

      // check if the password exist or not
      const userFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });
      if (rest?.password) {
        const getUserDetails = await userFb.get(userId);
        const isPassSame = await bcrypt.compare(
          rest?.password,
          getUserDetails?.password,
        );

        if (isPassSame) {
          return {
            errors: [],
            status: HttpStatus.CONFLICT,
            message: 'Please Provide Different Password',
          };
        }
        const password: string = await bcrypt.hash(rest?.password, 10);
        updatedData = {
          ...updatedData,
          password,
          confirmPassword: password,
        };
      }

      // update the user details
      const userUpdated = await userFb?.update(userId, updatedData);

      if (!userUpdated) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'User Not Updated',
        };
      }
      return {
        errors: [],
        status: HttpStatus.OK,
        message: 'User Updated SuccessFully',
      };
    } catch (err) {
      return {
        errors: [err?.message],
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Server Error',
      };
    }
  }
  async removeAndReturnNewImage(
    userId: string,
    newIdCard: Express.Multer.File,
  ): Promise<string> {
    try {
      const userFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });

      const getUserDetails = await userFb.get(userId);

      if (getUserDetails?.image) {
        // remove old image from bucket
        await this.firebaseConfigService.deleteFileByUrl(getUserDetails?.image);
      }
      return await this.firebaseConfigService.uploadImage(
        newIdCard,
        'identity',
      );
    } catch (err) {
      Logger.error('Error in removing old image', err?.message);
    }
  }
}
