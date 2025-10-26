export type updateAdds = {
  id?: string;
  addName?: string;
  addDescription?: string;
};

export type updateAddsResponse = {
  errors: string[];
  status: number;
  message: string;
  data: string;
};
