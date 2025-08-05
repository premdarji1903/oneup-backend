import { DynamicModule, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule, CommonService } from '@oneup/common';
import { RegistrationModule } from './registration/registration.module';
import { OtpVerifyModule } from './otp-verify/otp-verify.module';
import { LoginModule } from './login/login.module';
import { GetSessionByIdModule } from './get-session-by-id/get-session-by-id.module';
import { UpdateUserModule } from './update-user/update-user.module';
import { GetUserByIdModule } from './get-user-by-id/get-user-by-id.module';
import { UserListModule } from './user-list/user-list.module';
import { DeleteUserModule } from './delete-user/delete-user.module';

@Module({
  controllers: [AppController],
  providers: [AppService],
})
export class RootAppModule { }

export class AppModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootAppModule,
      imports: [CommonModule.forRootAsync(), RegistrationModule.forRootAsync(),
      OtpVerifyModule.forRootAsync(), LoginModule.forRootAsync(), GetSessionByIdModule.forRootAsync(),
      UpdateUserModule.forRootAsync(), GetUserByIdModule.forRootAsync(), UserListModule.forRootAsync(),
      DeleteUserModule.forRootAsync()],
      providers: [CommonService]
    }
  }
}