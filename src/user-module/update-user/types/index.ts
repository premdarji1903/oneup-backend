export type updateUserTypes = {
  userId: string;
  name?: string;
  dob?: string;
  address?: string;
  email?: string;
  idCard?: Express.Multer.File;
  updatedAt: Date;
  password?: string;
  confirmPassword?: string;
  image?: string;
};

export type upateUserResponse = {
  errors: string[];
  status: number;
  message: string;
};
