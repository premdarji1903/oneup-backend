import { DynamicModule, Module } from '@nestjs/common';
import { GetSessionByIdModule } from './get-session-by-id/get-session-by-id.module';
import { LoginModule } from './login/login.module';
import { RegistrationModule } from './registration/registration.module';
import { OtpVerifyModule } from './otp-verify/otp-verify.module';

@Module({})
export class RootAuthModule { }

export class AuthModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootAuthModule,
      imports: [GetSessionByIdModule.forRootAsync(), LoginModule.forRootAsync(),
      RegistrationModule.forRootAsync(), OtpVerifyModule.forRootAsync()]
    }
  }
}