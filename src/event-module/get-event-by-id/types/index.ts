export type getEventByIdTypes = {
  id: string;
};
export type getEventByIdResponse = {
  errors: string[];
  status: number;
  message: string;
  data: EventDetails;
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
  isShowName: boolean;
  isShowDescription: boolean;
  isShowStartDate: boolean;
  isShowEndDate: boolean;
  isShowRegistrationStartDate: boolean;
  isShowRegistrationEndDate: boolean;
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
