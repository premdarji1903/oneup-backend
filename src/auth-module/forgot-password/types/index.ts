export type ForgotPasswordRequestType = {
  email: string;
};

export type ForgotPasswordResponse = {
  errors: string[];
  status: number;
  message: string;
  data: string;
};
