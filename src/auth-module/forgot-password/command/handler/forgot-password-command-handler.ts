import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  collections,
  CommonService,
  EmailConfigurationService,
  firebaseFunctionsTypes,
  oneup,
} from '@oneup/common';
import { HttpStatus, Logger } from '@nestjs/common';
import { ForgotPasswordCommandImpl } from '../impl';
import { ForgotPasswordResponse } from '../../types';
import { forgotPasswordEmailTemplate } from '../../template';
import * as dayjs from 'dayjs';

@CommandHandler(ForgotPasswordCommandImpl)
export class ForgotPasswordCommandHandler
  implements ICommandHandler<ForgotPasswordCommandImpl>
{
  private readonly sendEmail: EmailConfigurationService;

  constructor(private readonly commonService: CommonService) {
    this.sendEmail = this.commonService.getEmailService();
  }

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(
    command: ForgotPasswordCommandImpl,
  ): Promise<ForgotPasswordResponse> {
    try {
      const { email } = command?.payload;
      const userfb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });

      const userCollection = await userfb.collection();
      let getUserDetailsByEmail = await userCollection
        .where('email', '==', email?.toLowerCase())
        .where('isOtpVerified', '==', true)
        .where('isDeleted', '==', false)
        .get();

      getUserDetailsByEmail = getUserDetailsByEmail?.docs[0];

      const userDetails = getUserDetailsByEmail
        ? {
            userId: getUserDetailsByEmail?.id,
            ...getUserDetailsByEmail.data(),
          }
        : null;
      if (!userDetails) {
        return {
          data: '',
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'User Does Not Exist',
        };
      }
      const otp: number = Math.floor(100000 + Math.random() * 900000);
      // save and send otp to the user
      await this.sendEmailToUser({
        otp,
        email: userDetails?.email,
        name: userDetails?.name,
        id: userDetails?.userId,
        isFromForgotPassword: true,
      });

      return {
        data: userDetails?.userId ?? '',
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
  async sendEmailToUser({ email, otp, name, id, isFromForgotPassword }) {
    try {
      await this.sendEmail.sendEmail({
        name,
        email,
        subject: '🔐 Your OTP for OneUp App For Reset Password',
        html: forgotPasswordEmailTemplate(otp, name),
      });

      const OTPCollection: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.OTP,
      });

      const data = {
        otp,
        email,
        name,
        userId: id,
        isFromForgotPassword,
        expiresAt: dayjs().add(10, 'minute').toDate(),
      };
      await OTPCollection.create({ ...data }).catch((err: any) => {
        Logger.error('Error while insert otp in collection---->', err?.message);
      });
    } catch (err) {
      Logger.error(
        'Error occured inside the sendEmailToUser Function- --->',
        err?.message,
      );
    }
  }
}
