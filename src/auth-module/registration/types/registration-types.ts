export type createUserPayload = {
  name: string;
  username: string;
  dob: string;
  address: string;
  email: string;
  idCard?: Express.Multer.File;
  password: string;
  confirmPassword?: string;
  isDeleted?: boolean;
  isPaid?: string;
  isOtpVerified?: boolean;
  playerId?: string;
  createdAt?: Date;
  updatedAt?: Date;
  role?: number;
  token?: string;
  image?: string;
};
