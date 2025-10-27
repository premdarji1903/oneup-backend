export type updateAdds = {
  id?: string;
  adName?: string;
  adDescription?: string;
  isActive: string;
};

export type updateAddsResponse = {
  errors: string[];
  status: number;
  message: string;
  data: string;
};
