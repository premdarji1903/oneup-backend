/* eslint-disable @typescript-eslint/no-unused-vars */
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  collections,
  FirebaseConfigService,
  firebaseFunctionsTypes,
  oneup,
} from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { CreateGameCommandImpl } from '../impl';

@CommandHandler(CreateGameCommandImpl)
export class CreateGameCommandHandler
  implements ICommandHandler<CreateGameCommandImpl>
{
  constructor(private readonly firebaseConfigService: FirebaseConfigService) {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(command: CreateGameCommandImpl): Promise<any> {
    try {
      let payload: any = command?.payload;
      const gameFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.GAME,
      });
      const gameCollection = await gameFB.collection();
      let isGameExistOrNot = await gameCollection
        .where('name', '==', payload?.name)
        .where('isDeleted', '==', false)
        .get();
      isGameExistOrNot = isGameExistOrNot?.docs[0]?.data();
      if (isGameExistOrNot) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Game is already exist',
        };
      }

      const { logo, ...rest } = payload;
      const image = await this.firebaseConfigService.uploadImage(
        logo,
        'game-logo',
      );
      payload = {
        ...rest,
        image,
        name: payload?.name,
        isDeleted: false,
        status: rest?.status,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const savedGame = await gameFB.create(payload);
      if (!savedGame) {
        return {
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Game is not created',
        };
      }
      return {
        data: savedGame?.id,
        errors: [],
        status: HttpStatus.OK,
        message: 'Game Created successfully',
      };
    } catch (err) {
      return {
        data: '',
        status: HttpStatus.CONFLICT,
        errors: [err?.message],
        message: `Server Error`,
      };
    }
  }
}
