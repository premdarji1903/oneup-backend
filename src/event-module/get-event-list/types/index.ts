export type payloadType = {
  page?: number;
  perPage?: number;
  search?: string;
};

export type EventListResponse = {
  errors: string[];
  status: number;
  message: string;
  data: EventListTypes;
};

export type EventListTypes = {
  count: number;
  EventDetails: EventDetails[];
};
export type EventDetails = {
  id: string;
  startDate: string;
  endDate: string;
  registrationStartDate: string;
  registrationEndDate: string;
  description: string;
  name: string;
  isShowName: boolean;
  isShowDescription: boolean;
  isShowStartDate: boolean;
  isShowEndDate: boolean;
  isShowRegistrationStartDate: boolean;
  isShowRegistrationEndDate: boolean;
};
