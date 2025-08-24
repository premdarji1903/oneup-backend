import { DynamicModule, Module } from '@nestjs/common';
import { EmailConfigurationService } from './email-configuration.service';
import { ConfigService } from '@nestjs/config';

@Module({
  providers: [EmailConfigurationService, ConfigService],
})
export class RootEmailConfigurationModule {}

export class EmailConfigurationModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootEmailConfigurationModule,
    };
  }
}
