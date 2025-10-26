import { DynamicModule, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule, CommonService } from '@oneup/common';
import { AuthModule } from './auth-module/auth-module.module';
import { UserModule } from './user-module/user-module.module';
import { GameModule } from './game-module/game.module';
import { EventModule } from './event-module/event-module.module';
import { DashboardModule } from './dashboard-module/dashboard-module.module';
import { BedgeModule } from './bedge-module/bedge.module';
import { AddModuleModule } from './add-module/add-module.module';

@Module({
  controllers: [AppController],
  providers: [AppService],
})
export class RootAppModule {}

export class AppModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootAppModule,
      imports: [
        CommonModule.forRootAsync(),
        AuthModule.forRootAsync(),
        UserModule.forRootAsync(),
        GameModule.forRootAsync(),
        EventModule.forRootAsync(),
        DashboardModule.forRootAsync(),
        BedgeModule.forRootAsync(),
        AddModuleModule.forRootAsync(),
      ],
      providers: [CommonService],
    };
  }
}
