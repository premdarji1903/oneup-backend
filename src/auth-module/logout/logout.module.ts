import { DynamicModule, Module } from '@nestjs/common';
import { LogoutService } from './logout.service';
import { LogoutController } from './logout.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { commandHandler } from './command/handler';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [CqrsModule],
  controllers: [LogoutController],
  providers: [LogoutService, ...commandHandler],
})
export class RootLogoutModule {}

export class LogoutModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootLogoutModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
