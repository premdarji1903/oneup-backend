import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  BadRequestException,
  UploadedFile,
  Res,
  Logger,
  HttpStatus,
} from '@nestjs/common';
import { CreateGameService } from './create-game.service';
import { CreateGameDto } from './dto/create-create-game.-request-dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { convertToDTO, Role, RoleEnum } from '@oneup/common';

@Controller('create-game')
export class CreateGameController {
  constructor(private readonly createGameService: CreateGameService) {}

  @Role({
    allow: [RoleEnum.USER],
  })
  @Post()
  @UseInterceptors(
    FileInterceptor('logo', {
      fileFilter: (req, file, callback) => {
        const allowedMimeTypes: string[] = [
          'image/jpeg',
          'image/png',
          'image/jpg',
        ];
        if (!allowedMimeTypes.includes(file.mimetype)) {
          return callback(
            new BadRequestException(
              'Only JPEG, PNG, or JPG images are allowed',
            ),
            false,
          );
        }
        callback(null, true);
      },
    }),
  )
  async createGame(
    @UploadedFile() logo: Express.Multer.File,
    @Res() res: Response,
    @Body(convertToDTO(CreateGameDto)) payload: CreateGameDto,
  ) {
    try {
      if (logo?.size > 1 * 1024 * 1024) {
        // errors.push('Image size must be less than 1 MB');
        return res.status(HttpStatus.CONFLICT).json({
          status: HttpStatus.CONFLICT,
          data: '',
          errors: ['Image size must be less than 1 MB'],
          message: `Image size must be less than 1 MB`,
        });
      }
      const finalPayload = {
        ...payload,
        description: payload?.description?.trimStart(),
        name: payload?.name?.trimStart(),
        status: payload?.status?.trim() === 'true' ? true : false,
        logo,
      };
      const response =
        await this.createGameService.createGameService(finalPayload);
      return res.status(HttpStatus.CREATED).json(response);
    } catch (err) {
      Logger.error('Server error', err?.message);
      res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        data: '',
        errors: [err?.message],
        message: `Server Error`,
      });
    }
  }
}
