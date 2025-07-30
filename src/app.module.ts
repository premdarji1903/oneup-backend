import { DynamicModule, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule, CommonService } from '@oneup/common';
import { RegistrationModule } from './registration/registration.module';

@Module({
  controllers: [AppController],
  providers: [AppService],
})
export class RootAppModule { }

export class AppModule {
  static async forRootAsync(): Promise<DynamicModule> {
    return {
      module: RootAppModule,
      imports: [CommonModule.forRootAsync(), RegistrationModule.forRootAsync()],
      providers: [CommonService]
    }
  }
}