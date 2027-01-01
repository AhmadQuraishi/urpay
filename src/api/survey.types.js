// @flow

import type {APIResponseType} from '../util/types';

export interface SurveyInterface {
  getStatus(
    req: GetStatusReqType
  ): Promise<{body: GetStatusResType} & APIResponseType>;

  getToBeAnswered(
    req: GetToBeAnsweredReqType
  ): Promise<{body: GetToBeAnsweredResType} & APIResponseType>;

  saveAnswer(
    req: SaveAnswerReqType
  ): Promise<{body: SaveAnswerResType} & APIResponseType>;
}

export const SurveyTemplate = {
  // For now we only support monthly #mbarghash

  CSAT_CARD_PAYMENT: 'CSAT_CARD_PAYMENT',
  CSAT_FOOD_PICKUP: 'CSAT_FOOD_PICKUP',
  CSAT_MONEY_GRAM: 'CSAT_MONEY_GRAM',
  CSAT_SOCIAL_EXPENSE_SETTLEMENT: 'CSAT_SOCIAL_EXPENSE_SETTLEMENT',
  CSAT_W2W: 'CSAT_W2W',
  NPS_MONTHLY: 'NPS_MONTHLY',
};

export const SurveyStatus = {
  ANSWERED: 'ANSWERED',
  SKIPPED: 'SKIPPED',
  UNANSWERED: 'UNANSWERED',
};

export type Survey = {
  surveyRecordExists: boolean,
  recordId?: string,
  surveyId: string,
  surveyStatus: SurveyStatus,
  templateEnabled?: boolean,
  templateId: SurveyTemplate,
};

export type SurveyAnswer = {
  surveyStatus: SurveyStatus,
  templateId: SurveyTemplate,
  recordId?: string,
  answer1?: string,
  answer2?: string,
  answer3?: string,
  answer4?: string,
};

export type GetStatusReqType = {
  templateId: SurveyTemplate,
  recordId?: string,
};

export type GetStatusResType = Survey;

export type GetToBeAnsweredReqType = {};

export type GetToBeAnsweredResType = Survey;

export type SaveAnswerReqType = SurveyAnswer;

export type SaveAnswerResType = {
  surveyId: string,
};
