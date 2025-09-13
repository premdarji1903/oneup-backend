export type GetBedgesofUserRequest = {
  userId: string;
};

export type GetBedgesofUserResponse = {
  data: BedgesDetails[];
  errors: string[];
  status: number;
  message: string;
};

export type BedgesDetails = {
  bedgeName: string;
  isActive: boolean;
  bedgeId: string;
};
