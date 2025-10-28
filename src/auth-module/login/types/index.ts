export type LoginRequestType = {
  playerId: string;
  password: string;
  token?: string;
};

export type LoginResponseType = {
  errors: string[];
  status: number;
  message: string;
  data: string;
};
