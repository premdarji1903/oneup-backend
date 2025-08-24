import { DynamicModule, Module } from '@nestjs/common';
import { LoginService } from './login.service';
import { LoginController } from './login.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { commandHandler } from './command/handler';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [CqrsModule],
  controllers: [LoginController],
  providers: [LoginService, ...commandHandler],
})
export class RootLoginModule {}

export class LoginModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootLoginModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
