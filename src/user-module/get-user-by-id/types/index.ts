export type getUserByIdTypes = {
  id: string;
};

export type getUserByIdResponse = {
  errors: string[];
  status: number;
  message: string;
  data: userDetails;
};

export type userDetails = {
  dob: string;
  userName: string;
  playerId: string;
  name: string;
  address: string;
  email: string;
  id: string;
  role: string;
  bedgeDetails?: BedgeDetails;
  image?: string;
};

type BedgeDetails = {
  bedgeId: string;
  bedgeName: string;
  isActive: boolean;
  image?: string;
};
