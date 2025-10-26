export type updateAdds = {
  addId?: string;
  addName?: string;
  addDescription?: string;
};

export type updateAddsResponse = {
  errors: string[];
  status: number;
  message: string;
};
