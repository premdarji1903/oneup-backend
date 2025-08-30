export type otpVerifyPayload = {
  id: string;
  otp: number;
  isFromForgotPassword?: boolean;
};
