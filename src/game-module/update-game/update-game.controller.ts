import {
  Controller,
  Body,
  Patch,
  UseInterceptors,
  UploadedFile,
  Res,
  Logger,
  HttpStatus,
} from '@nestjs/common';
import { UpdateGameService } from './update-game.service';
import {
  collections,
  convertToDTO,
  firebaseFunctionsTypes,
  oneup,
  Role,
  RoleEnum,
} from '@oneup/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { UpdateGameDTO } from './dto/update-game.-request-dto';
import { updateGameTypes } from './types';

@Controller('update-game')
export class UpdateGameController {
  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }
  constructor(private readonly updateGameService: UpdateGameService) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @UseInterceptors(FileInterceptor('logo'))
  @Patch()
  async update(
    @UploadedFile() logo: Express.Multer.File,
    @Res() res: Response,
    @Body(convertToDTO(UpdateGameDTO)) payload: UpdateGameDTO,
  ) {
    try {
      const errors: string[] = [];
      // trim the values

      if (logo && logo.size > 1 * 1024 * 1024) {
        errors.push('Image size must be less than 1 MB');
      }
      if (payload?.name) {
        payload.name = payload?.name?.trim();
      }

      if (payload?.status) {
        payload.status = payload?.status?.trim();
      }

      if (payload?.description) {
        payload.description = payload?.description?.trimStart();
      }
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (logo && !allowedTypes.includes(logo?.mimetype)) {
        errors.push('ID card must be an image (jpeg/png/jpg)');
      }

      // Throw if any errors
      if (errors?.length > 0) {
        return res.status(HttpStatus.CONFLICT).json({
          data: null,
          errors,
          status: HttpStatus.CONFLICT,
          message: 'Invalid Fields',
        });
      }

      const checkGameCollection: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.GAME,
      });
      const isGameExistorNot = await checkGameCollection?.get(payload?.gameId);

      if (isGameExistorNot?.empty) {
        return res.status(HttpStatus.CONFLICT).json({
          data: null,
          errors: [],
          messgae: `Hame Does not exist`,
          status: HttpStatus.CONFLICT,
        });
      }

      if (isGameExistorNot?.isDeleted) {
        return res.status(HttpStatus.CONFLICT).json({
          status: HttpStatus.CONFLICT,
          errors: [],
          message: `Game Not Found`,
        });
      }

      let finalPayload: updateGameTypes = {
        ...payload,
        status: payload?.status ? payload?.status : isGameExistorNot?.status,
        updatedAt: new Date(),
      };
      if (logo) {
        finalPayload = {
          ...finalPayload,
          gameId: payload?.gameId,
          logo,
        };
      }
      const response = await this.updateGameService.updateGame(finalPayload);
      return res.status(HttpStatus.CREATED).json(response);
    } catch (err) {
      Logger.error('Server error', err?.message);
      return res.status(500).json({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        errors: [err?.message],
        message: `Server Error`,
      });
    }
  }
}
