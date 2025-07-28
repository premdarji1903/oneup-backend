import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
// import { firebaseFunctionsTypes, oneup } from '@oneup/common';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  // example of the common function
  // @oneup()
  // async fb({ ...options }: any): Promise<any> {
  //   return options.return(options)
  // }

  @Get()
  async getHello(): Promise<string> {
    // const checkUserCollection: firebaseFunctionsTypes = await this.fb({
    //   collectionName: "user"
    // })

    return this.appService.getHello();
  }
}
