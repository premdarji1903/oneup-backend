export type CreateAdd = {
  addName: string;
  addDescription: string;
  image: Express.Multer.File;
};

export type CreateAddResponse = {
  errors: string[];
  status: number;
  message: string;
};
