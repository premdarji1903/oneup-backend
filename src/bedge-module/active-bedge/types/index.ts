import { Request } from 'express';

export type ActiveBedgeRequestType = {
  bedgeId: string;
  isActive: boolean;
  request: Request | any;
};

export type ActiveBedgeReponseType = {
  errors: string[];
  status: number;
  message: string;
};
