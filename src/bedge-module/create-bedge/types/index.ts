export type CreateBedge = {
  bedgeName: string;
  logo: Express.Multer.File;
};

export type CreateBedgeResponse = {
  errors: string[];
  status: number;
  message: string;
};
