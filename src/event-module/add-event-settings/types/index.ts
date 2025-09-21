export type AddEventSettingRequestTypes = {
  id: string;
  isShowName?: boolean;
  isShowDescription?: boolean;
  isShowStartDate?: boolean;
  isShowEndDate?: boolean;
  isShowRegistrationStartDate?: boolean;
  isShowRegistrationEndDate?: boolean;
};

export type AddEventSettingResponse = {
  errors: string[];
  status: number;
  message: string;
};
