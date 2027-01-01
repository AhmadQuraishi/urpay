export type PEPType = 100 | 200 | 300 | 301 | 302;

export type PEPCRMQuestionnairesReqType = {
  pepType: PEPType;
  requestId: string;
  sessionLanguage: 'EN' | 'AR' | string;
};

export type QuestionnaireItemType = {
  questionId: string;
  question: string;
  answer: string;
  status: 'Active' | 'InActive';
  key?: string;
};

export type PEPCRMQuestionnairesResType = {
  pepType: PEPType;
  items: Array<QuestionnaireItemType>;
};

export type QuestionAnswerType = {
  questionId: string;
  answer: string;
};

export type PEPCRMCreateReqType = {
  customerId: number;
  customerType: number;
  poi: string;
  poiType: 'NAT' | 'IQA' | 'IQAMA' | 'BOR';
  source: 'R' | 'P';
  position: string;
  questionAnswers: Array<QuestionAnswerType>;
  pepType: PEPType;
  requestId: string;
  sessionLanguage: 'EN' | 'AR' | string;
};

export type PEPCRMCreateResType = {
  responseCode: string;
  message: string;
  pepRequestId: string;
};

export type APIResponseType = {
  withError: boolean;
  errorCode?: string;
  body: any;
};
