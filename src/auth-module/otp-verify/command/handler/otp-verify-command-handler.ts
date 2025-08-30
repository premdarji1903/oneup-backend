import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { OtpVerifyCommandImpl } from '../impl';
import { SendPalyerIdToEmail } from '../../send-player-id.service';

@CommandHandler(OtpVerifyCommandImpl)
export class OtpVerifyCommandHandler
  implements ICommandHandler<OtpVerifyCommandImpl>
{
  constructor(private readonly sendPalyerIdToEmail: SendPalyerIdToEmail) {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(command: OtpVerifyCommandImpl): Promise<any> {
    try {
      const { id, otp } = command?.payload;
      const otpFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.OTP,
      });
      const otpCollection = await otpFb.collection();

      // check if the request is comming from forgot password

      if (command?.payload?.isFromForgotPassword) {
        const otpData = await otpCollection
          .where('userId', '==', id)
          .where('otp', '==', otp)
          .where('isFromForgotPassword', '==', true)
          .where('expiresAt', '>', new Date())
          .get();

        if (otpData.empty) {
          return {
            errors: [],
            status: HttpStatus.CONFLICT,
            message: 'Otp Invalid',
          };
        }
        return {
          errors: [],
          status: HttpStatus.OK,
          message: 'Otp Verify successfully',
        };
      }
      // check if the otp is valid or not
      const otpData = await otpCollection
        .where('userId', '==', id)
        .where('otp', '==', otp)
        .where('expiresAt', '>', new Date())
        .get();

      if (otpData.empty) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Otp Invalid',
        };
      }

      // update the user data
      const userFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });
      await userFB.update(id, { isOtpVerified: true });
      // send player id to the user
      await this.sendPalyerIdToEmail.sendPlayerId(id);
      return {
        errors: [],
        status: HttpStatus.OK,
        message: 'Otp Verify successfully',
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
