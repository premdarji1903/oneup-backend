import {
  Controller,
  Body,
  Patch,
  Param,
  Res,
  HttpStatus,
  Logger,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { UpdateBedgeService } from './update-bedge.service';
import { UpdateBedgeRequestDto } from './dto/update-bedge-request.dto';
import { Response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { convertToDTO, Role, RoleEnum } from '@oneup/common';

@Controller('update-bedge')
export class UpdateBedgeController {
  constructor(private readonly updateBedgeService: UpdateBedgeService) {}

  @Role({
    allow: [RoleEnum.ADMIN],
  })
  @UseInterceptors(FileInterceptor('logo'))
  @Patch(':id')
  async update(
    @UploadedFile() logo: Express.Multer.File,
    @Param('id') bedgeId: string,
    @Body(convertToDTO(UpdateBedgeRequestDto))
    updateUpdateBedgeDto: UpdateBedgeRequestDto,
    @Res() res: Response,
  ) {
    try {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];

      // Throw if any errors
      if (logo && !allowedTypes.includes(logo?.mimetype)) {
        return res.status(HttpStatus.CONFLICT).json({
          data: null,
          errors: ['Bedge must be an image (jpeg/png/jpg)'],
          status: HttpStatus.CONFLICT,
          message: 'Invalid Fields',
        });
      }

      if (logo && logo?.size > 1 * 1024 * 1024) {
        // errors.push('Image size must be less than 1 MB');
        return res.status(HttpStatus.CONFLICT).json({
          status: HttpStatus.CONFLICT,
          data: '',
          errors: ['Logo size must be less than 1 MB'],
          message: `Logo size must be less than 1 MB`,
        });
      }

      const response = await this.updateBedgeService.update({
        bedgeId,
        logo,
        ...updateUpdateBedgeDto,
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
