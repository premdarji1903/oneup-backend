export type updateAdds = {
  id?: string;
  adName?: string;
  adDescription?: string;
  isActive: string;
  image: any;
};

export type updateAddsResponse = {
  errors: string[];
  status: number;
  message: string;
  data: string;
};
