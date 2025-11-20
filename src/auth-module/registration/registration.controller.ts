import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  UploadedFile,
  Logger,
  BadRequestException,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { RegistrationService } from './registration.service';
import { CreateUserDto } from './dto/create-registration.dto';
import {
  collections,
  convertToDTO,
  firebaseFunctionsTypes,
  oneup,
} from '@oneup/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';

@Controller('registration')
export class RegistrationController {
  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  constructor(private readonly registrationService: RegistrationService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('idCard', {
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
    @UploadedFile() idCard: Express.Multer.File,
    @Res() res: Response,
    @Body(convertToDTO(CreateUserDto)) payload: CreateUserDto,
  ) {
    try {
      const errors: string[] = [];

      if (idCard.size > 1 * 1024 * 1024) {
        errors.push('Image size must be less than 1 MB');
      }
      // trim the values
      payload.username = payload?.username?.trim();
      payload.email = payload?.email?.trim();
      payload.dob = payload?.dob?.trim();
      payload.password = payload?.password?.trim();
      payload.confirmPassword = payload?.confirmPassword?.trim();

      // remove space from starting
      payload.address = payload?.address?.trimStart();
      payload.name = payload?.name?.trimStart();

      // Validate name
      if (typeof payload.name !== 'string' || payload.name.length < 2) {
        errors.push('Name must be at least 2 characters');
      }

      // Validate username
      if (
        typeof payload.username !== 'string' ||
        !/^[a-zA-Z0-9_]{3,20}$/.test(payload.username)
      ) {
        errors.push(
          'Username must be 3–20 characters and contain only letters, numbers, and underscores',
        );
      }

      // Validate DOB
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(payload.dob) ||
        isNaN(Date.parse(payload.dob))
      ) {
        errors.push('DOB must be a valid date in YYYY-MM-DD format');
      }

      // Validate address
      if (typeof payload.address !== 'string' || payload.address.length < 5) {
        errors.push('Address must be at least 5 characters');
      }
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (!idCard || !allowedTypes.includes(idCard.mimetype)) {
        errors.push('ID card must be an image (jpeg/png/jpg)');
      }

      // Validate email
      if (
        typeof payload?.email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)
      ) {
        errors.push('Email must be a valid email address');
      }
      // Validate password

      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,20}$/;

      if (
        typeof payload?.password !== 'string' ||
        !passwordRegex.test(payload.password)
      ) {
        errors.push(
          'Password must be 6–20 characters and include at least one uppercase letter, one lowercase letter, one number, and one special character',
        );
      }

      // Validate confirmPassword
      if (payload?.password !== payload?.confirmPassword) {
        errors.push('Password and Confirm Password must match');
      }

      // Throw if any errors
      if (errors.length > 0) {
        return res.status(HttpStatus.CONFLICT).json({
          data: null,
          errors,
          status: HttpStatus.CONFLICT,
          message: 'Invalid Fields',
        });
      }

      const checkUserCollection: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });
      const fbCollection = await checkUserCollection?.collection();
      const isUserExistorNot = await fbCollection
        .where('username', '==', payload?.username?.toLowerCase())
        .limit(1)
        .get();

      const isEmailExistorNot = await fbCollection
        .where('email', '==', payload?.email?.toLowerCase())
        .limit(1)
        .get();

      if (!isUserExistorNot.empty) {
        return res.status(HttpStatus.CONFLICT).json({
          data: null,
          errors: [],
          messgae: `User is already exist with this username ${payload?.username}`,
          status: HttpStatus.CONFLICT,
        });
      }

      if (!isEmailExistorNot.empty) {
        return res.status(HttpStatus.CONFLICT).json({
          data: null,
          errors: [],
          messgae: `User is already exist with this email ${payload?.email}`,
          status: HttpStatus.CONFLICT,
        });
      }
      const response = await this.registrationService.registration({
        idCard,
        ...payload,
      });
      return res.status(HttpStatus.CREATED).json(response);
    } catch (err) {
      Logger.error('Server error', err?.message);
      res.status(500).json({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        data: '',
        errors: [err?.message],
        message: `Server Error`,
      });
    }
  }
}
