import {
  Controller,
  Post,
  Body,
  Res,
  Logger,
  HttpStatus,
  UseInterceptors,
  BadRequestException,
  UploadedFile,
} from '@nestjs/common';
import { CreateAddService } from './create-add.service';
import { Response } from 'express';
import { convertToDTO, Role, RoleEnum } from '@oneup/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateAddRequestDto } from './dto/create-add-request.dto';

@Controller('create-add')
export class CreateAddController {
  constructor(private readonly CreateAddService: CreateAddService) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @Post()
  @UseInterceptors(
    FileInterceptor('image', {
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
  async create(
    @UploadedFile() image: Express.Multer.File,
    @Body(convertToDTO(CreateAddRequestDto))
    createCreateAddDto: CreateAddRequestDto,
    @Res() res: Response,
  ) {
    try {
      if (!image) {
        return res.status(HttpStatus.CONFLICT).json({
          data: null,
          errors: ['Please Provide add Logo'],
          status: HttpStatus.CONFLICT,
          message: 'Invalid Fields',
        });
      }
      const response = await this.CreateAddService.CreateAdd({
        image,
        ...createCreateAddDto,
      });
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
