export type payloadType = {
  page?: number;
  perPage?: number;
  search?: string;
};

export type BedgeListResponse = {
  errors: string[];
  status: number;
  message: string;
  data: BedgeListTypes;
};

export type BedgeListTypes = {
  count: number;
  BedgeDetails: BedgeDetails[];
};
export type BedgeDetails = {
  bedgeName: string;
  id: string;
};
