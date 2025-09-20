export type RemoveBedgeFromUserRequest = {
  bedgeId: string;
  userId: string;
};

export type RemoveBedgeFromUserResponse = {
  errors: string[];
  status: number;
  message: string;
};
