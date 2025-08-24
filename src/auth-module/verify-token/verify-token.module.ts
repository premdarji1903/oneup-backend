import { DynamicModule, Module } from '@nestjs/common';
import { VerifyTokenService } from './verify-token.service';
import { VerifyTokenController } from './verify-token.controller';
import { CommonModule, CommonService } from '@oneup/common';
import { CqrsModule } from '@nestjs/cqrs';
import { commandHandler } from './command/handler';

@Module({
  imports: [CqrsModule],
  controllers: [VerifyTokenController],
  providers: [VerifyTokenService, ...commandHandler],
})
export class RotVerifyTokenModule {}

export class VerifyTokenModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RotVerifyTokenModule,
      imports: [CommonModule.forRootAsync()],
      providers: [CommonService],
    };
  }
}
