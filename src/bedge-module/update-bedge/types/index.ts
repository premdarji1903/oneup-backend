export type updateBedges = {
  bedgeId: string;
  bedgeName?: string;
};

export type updateBedgesResponse = {
  errors: string[];
  status: number;
  message: string;
};
