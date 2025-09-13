export type updateBedges = {
  bedgeId: string;
  bedgeName?: string;
  logo?: Express.Multer.File;
};

export type updateBedgesResponse = {
  errors: string[];
  status: number;
  message: string;
};
