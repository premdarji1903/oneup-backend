import {
  Controller,
  Body,
  Res,
  HttpStatus,
  Logger,
  Post,
  BadRequestException,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { UpdateAddService } from './update-add.service';
import { UpdateAddRequestDto } from './dto/update-add-request.dto';
import { Response } from 'express';
import { convertToDTO, Role, RoleEnum } from '@oneup/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('update-ad')
export class UpdateAddController {
  constructor(private readonly updateAddService: UpdateAddService) {}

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
  async update(
    @UploadedFile() image: Express.Multer.File,
    @Body(convertToDTO(UpdateAddRequestDto))
    updateUpdateAddDto: UpdateAddRequestDto,
    @Res()
    res: Response,
  ) {
    try {
      if (image?.size > 1 * 1024 * 1024) {
        // errors.push('Image size must be less than 1 MB');
        return res.status(HttpStatus.CONFLICT).json({
          status: HttpStatus.CONFLICT,
          data: '',
          errors: ['Image size must be less than 1 MB'],
          message: `Image size must be less than 1 MB`,
        });
      }
      const response = await this.updateAddService.update({
        ...updateUpdateAddDto,
        image,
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
