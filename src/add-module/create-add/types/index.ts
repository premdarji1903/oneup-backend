export type CreateAdd = {
  adName: string;
  adDescription: string;
  isActive: boolean;
  image: Express.Multer.File;
};

export type CreateAddResponse = {
  errors: string[];
  status: number;
  message: string;
};
