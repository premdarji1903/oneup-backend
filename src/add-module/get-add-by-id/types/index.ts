export type getAddByIdTypes = {
  id: string;
};
export type getAddByIdResponse = {
  errors: string[];
  status: number;
  message: string;
  data: AddDetails;
};

export type AddDetails = {
  id: string;
  adName: string;
  adDescription: string;
  isActive: boolean;
  image?: string;
};
