export type getGameByIdTypes = {
  id: string;
};
export type getGameByIdResponse = {
  errors: string[];
  status: number;
  message: string;
  data: gameDetails;
};

export type gameDetails = {
  id: string;
  name: string;
  status: string;
  description: string;
  image: string;
};
