export type AssignBedgesToUserRequest = {
  userId: string;
  bedges: string[];
};

export type AssignBedgesToUserResponse = {
  errors: string[];
  status: number;
  message: string;
};
