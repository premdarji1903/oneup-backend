/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Controller,
  Body,
  UseInterceptors,
  UploadedFile,
  Res,
  HttpStatus,
  Logger,
  Patch,
} from '@nestjs/common';
import { UpdateUserService } from './update-user.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import {
  collections,
  convertToDTO,
  firebaseFunctionsTypes,
  oneup,
  Role,
  RoleEnum,
} from '@oneup/common';
import { UpdateUserDTO } from './dto/update-user-request.dto';
import { updateUserTypes } from './types';

@Controller('update-user')
export class UpdateUserController {
  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  constructor(private readonly updateUserService: UpdateUserService) {}
  // @Role({
  //   allow: [RoleEnum.ADMIN],
  // })
  @UseInterceptors(FileInterceptor('idCard'))
  @Patch()
  async create(
    @UploadedFile() idCard: Express.Multer.File,
    @Res() res: Response,
    @Body(convertToDTO(UpdateUserDTO)) payload: UpdateUserDTO,
  ) {
    try {
      const errors: string[] = [];

      if (idCard && idCard.size > 1 * 1024 * 1024) {
        errors.push('Image size must be less than 1 MB');
      }

      if (payload?.address) {
        payload.address = payload?.address?.trimStart();
      }

      if (payload?.dob) {
        payload.dob = payload?.dob?.trim();
      }

      if (payload?.email) {
        payload.email = payload?.email?.trim();
      }
      // remove space from starting

      if (payload?.name) {
        payload.name = payload?.name?.trimStart();
      }

      if (payload?.password) {
        payload.password = payload?.password?.trim();
      }

      if (payload?.confirmPassword) {
        payload.confirmPassword = payload?.confirmPassword?.trim();
      }

      // Validate name
      if (
        (payload?.name && typeof payload?.name !== 'string') ||
        payload?.name?.length < 2
      ) {
        errors.push('Name must be at least 2 characters');
      }

      // Validate DOB
      if (
        payload?.dob &&
        (!/^\d{4}-\d{2}-\d{2}$/.test(payload?.dob) ||
          isNaN(Date.parse(payload?.dob)))
      ) {
        errors.push('DOB must be a valid date in YYYY-MM-DD format');
      }

      // Validate address
      if (
        (payload?.address && typeof payload?.address !== 'string') ||
        payload?.address?.length < 5
      ) {
        errors.push('Address must be at least 5 characters');
      }
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (idCard && !allowedTypes.includes(idCard.mimetype)) {
        errors.push('ID card must be an image (jpeg/png/jpg)');
      }

      // Validate email
      if (
        payload?.email &&
        (typeof payload?.email !== 'string' ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload?.email))
      ) {
        errors.push('Email must be a valid email address');
      }

      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,20}$/;

      if (
        (payload?.password && typeof payload?.password !== 'string') ||
        (payload?.password && !passwordRegex.test(payload?.password))
      ) {
        errors.push(
          'Password must be 6–20 characters and include at least one uppercase letter, one lowercase letter, one number, and one special character',
        );
      }

      // Validate confirmPassword
      if (
        payload?.password &&
        payload?.confirmPassword &&
        payload?.password !== payload?.confirmPassword
      ) {
        errors.push('Password and Confirm Password must match');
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

      const checkUserCollection: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.USER,
      });
      const isUserExistorNot = await checkUserCollection?.get(payload?.userId);

      if (isUserExistorNot?.empty) {
        return res.status(HttpStatus.CONFLICT).json({
          data: null,
          errors: [],
          messgae: `User Does not exist`,
          status: HttpStatus.CONFLICT,
        });
      }

      if (isUserExistorNot?.isDeleted) {
        return res.status(HttpStatus.CONFLICT).json({
          status: HttpStatus.CONFLICT,
          errors: [],
          message: `User Not Found`,
        });
      }

      if (!isUserExistorNot?.isOtpVerified) {
        return res.status(HttpStatus.CONFLICT).json({
          status: HttpStatus.CONFLICT,
          errors: [],
          message: `User Doest Not Completed the registration`,
        });
      }

      let finalPayload: updateUserTypes = {
        ...payload,
        updatedAt: new Date(),
      };
      if (idCard) {
        finalPayload = {
          ...finalPayload,
          userId: payload?.userId,
          idCard,
        };
      }
      const response = await this.updateUserService.updateUser(finalPayload);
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
