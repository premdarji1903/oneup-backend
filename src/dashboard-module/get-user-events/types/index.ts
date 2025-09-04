export type GetUserRequestType = {
  request?: Request | any;
};

export type GetUserResponseType = {
  data: EventDetails[];
  status: number;
  errors: string[];
  message: string;
};

export type EventDetails = {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  registrationStartDate: string;
  registrationEndDate: string;
  games: gameDetails[];
  eventtypes: EventTypeDetails[];
};

type gameDetails = {
  name: string;
  id: string;
  description: string;
  logo: string;
  status: boolean;
};
type EventTypeDetails = {
  eventTypeName: string;
  id: string;
};
