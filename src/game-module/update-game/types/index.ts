export type updateGameTypes = {
  gameId: string;
  name?: string;
  description?: string;
  logo?: Express.Multer.File;
  status: string;
  updatedAt: Date;
  image?: string;
};

export type upateGameResponse = {
  errors: string[];
  status: number;
  message: string;
};
