import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  collections,
  CommonService,
  firebaseFunctionsTypes,
  oneup,
  RoleEnum,
} from '@oneup/common';
import { HttpStatus, Logger } from '@nestjs/common';
import { LoginCommandImpl } from '../impl';
import { LoginResponseType } from '../../types';
import * as bcrypt from 'bcryptjs';
import * as dayjs from 'dayjs';

@CommandHandler(LoginCommandImpl)
export class LoginCommandHandler implements ICommandHandler<LoginCommandImpl> {
  constructor(private readonly commonService: CommonService) {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(command: LoginCommandImpl): Promise<LoginResponseType> {
    try {
      console.log('payload inside the login command handler', command?.payload);
      const { playerId, password } = command?.payload;
      const userfb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });
      const userCollection = await userfb.collection();
      let getUserDetailsByPlayerId = await userCollection
        .where('playerId', '==', playerId?.toUpperCase())
        .where('isOtpVerified', '==', true)
        .where('isDeleted', '==', false)
        .get();
      getUserDetailsByPlayerId = getUserDetailsByPlayerId?.docs[0];

      let userDetails = getUserDetailsByPlayerId
        ? {
            userId: getUserDetailsByPlayerId?.id,
            ...getUserDetailsByPlayerId.data(),
          }
        : null;
      if (!userDetails) {
        return {
          data: '',
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'PlayerId Does Not Exist',
        };
      }
      if (userDetails?.role === RoleEnum.USER) {
        userDetails = {
          ...userDetails,
          token: command?.payload?.token ?? '',
        };
      }

      userDetails = {
        ...userDetails,
      };
      // check if the password is match or not
      const isPasswordCorrectOrnot: boolean = await bcrypt?.compare(
        password,
        userDetails?.password,
      );
      if (!isPasswordCorrectOrnot) {
        return {
          data: '',
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Please Enter Valid Password',
        };
      }
      // before generate new session remove old session
      await this.removeOldSession(playerId);
      const generateUID = this.commonService.generateUID(32);
      // stores the token into the session collection
      await this.savedToken(userDetails, generateUID);

      // Store FCM Tokens
      await this.savefcmToken(userDetails);

      return {
        data: generateUID,
        errors: [],
        status: HttpStatus.OK,
        message: 'Login successfully',
      };
    } catch (err) {
      return {
        data: '',
        status: HttpStatus.CONFLICT,
        errors: [err?.message],
        message: `Server Error`,
      };
    }
  }
  async savedToken(userDetails: any, token: string) {
    try {
      const sessionFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.SESSION,
      });

      const sessionPayload = {
        ...userDetails,
        token,
        expiresAt: dayjs().add(2, 'days').toDate(),
      };
      await sessionFb.create(sessionPayload);
      Logger.log('New Session generated ');
    } catch (err) {
      Logger.error('Error occured while saved token--->', err?.message);
    }
  }

  async removeOldSession(playerId: string) {
    try {
      const sessionFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.SESSION,
      });
      const sessionCollection = await sessionFb.collection();
      const getAllSession = await sessionCollection
        .where('playerId', '==', playerId)
        .get();
      const sessionIds = await getAllSession?.docs?.map((doc: any) => doc?.id);
      sessionIds?.forEach(async (element: string) => {
        await sessionFb.delete(element);
        Logger.log(`Session Deleted--> ${element}`);
      });
    } catch (err) {
      Logger.error('Error occured while removing the session', err?.message);
    }
  }

  async savefcmToken(userDetails: any) {
    try {
      console.log('userDetails inside the login', userDetails);
      const userFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });
      await userFb.update(userDetails?.userId, { token: userDetails?.token });
      Logger.log('Token Updated generated ');
    } catch (err) {
      Logger.error('Error occured while saved token--->', err?.message);
    }
  }
}
