export type DeleteAddRequest = {
  id: string;
};

export type DeleteAddResponse = {
  errors: string[];
  status: number;
  message: string;
};
