export type getBedgeByIdTypes = {
  id: string;
};
export type getBedgeByIdResponse = {
  errors: string[];
  status: number;
  message: string;
  data: BedgeDetails;
};

export type BedgeDetails = {
  id: string;
  bedgeName: string;
  image: string;
};
