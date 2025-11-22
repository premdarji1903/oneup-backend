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
import { CreateBedgeService } from './create-bedge.service';
import { Response } from 'express';
import { CreateBedgeRequestDto } from './dto/create-bedge-request.dto';
import { convertToDTO, Role, RoleEnum } from '@oneup/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('create-bedge')
export class CreateBedgeController {
  constructor(private readonly createBedgeService: CreateBedgeService) {}

  @Role({
    allow: [RoleEnum.ADMIN],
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
  async create(
    @UploadedFile() logo: Express.Multer.File,
    @Body(convertToDTO(CreateBedgeRequestDto))
    createCreateBedgeDto: CreateBedgeRequestDto,
    @Res() res: Response,
  ) {
    try {
      if (!logo) {
        return res.status(HttpStatus.CONFLICT).json({
          data: null,
          errors: ['Please Provide Bedge Logo'],
          status: HttpStatus.CONFLICT,
          message: 'Invalid Fields',
        });
      }

      if (logo?.size > 1 * 1024 * 1024) {
        // errors.push('Image size must be less than 1 MB');
        return res.status(HttpStatus.CONFLICT).json({
          status: HttpStatus.CONFLICT,
          data: '',
          errors: ['Logo size must be less than 1 MB'],
          message: `Logo size must be less than 1 MB`,
        });
      }

      const response = await this.createBedgeService.createBedge({
        logo,
        ...createCreateBedgeDto,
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
