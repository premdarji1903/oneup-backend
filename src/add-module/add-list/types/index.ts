export type payloadType = {
  page?: number;
  perPage?: number;
  search?: string;
};

export type AddListResponse = {
  errors: string[];
  status: number;
  message: string;
  data: AddListTypes;
};

export type AddListTypes = {
  count: number;
  AddDetails: AddDetails[];
};
export type AddDetails = {
  adName: string;
  adDescription: string;
  isActive: boolean;
  id: string;
};
