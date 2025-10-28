import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  collections,
  firebaseFunctionsTypes,
  oneup,
  RoleEnum,
} from '@oneup/common';
import { HttpStatus, Logger } from '@nestjs/common';
import { LogOutCommandImpl } from '../impl';
import { logoutResponsetype } from '../../types';

@CommandHandler(LogOutCommandImpl)
export class LogOutCommandHandler
  implements ICommandHandler<LogOutCommandImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(command: LogOutCommandImpl): Promise<logoutResponsetype> {
    try {
      const { id } = command?.payload;
      const sessionFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.SESSION,
      });
      const sessionCollection = await sessionFb?.collection();
      let getSessionByid = await sessionCollection
        .where('token', '==', id)
        .get();

      const sessionData = getSessionByid?.docs[0]?.data();

      if (sessionData.role === RoleEnum.USER) {
        const userFB: firebaseFunctionsTypes = await this.fb({
          collectionName: collections.USER,
        });

        await userFB.update(sessionData?.userId, { token: '' });
        Logger.log('Token Removed successfully for logout');
      }

      getSessionByid = getSessionByid?.docs[0]?.id;

      if (!getSessionByid) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Session Expired',
        };
      }
      // delete session
      await sessionFb.delete(getSessionByid);
      return {
        errors: [],
        status: HttpStatus.OK,
        message: 'Logout successfully',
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
