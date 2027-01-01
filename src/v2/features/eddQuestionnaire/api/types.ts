import type {APIResponseType} from 'src/util/types.ts';

export type EddQuestionnaireAnswerType = {
  displayOrder?: number;
  id: string;
  response: string;
  responseAr?: string;
  status?: 'ACTIVE' | 'INACTIVE';
};

export type EddQuestionnaireQuestionType = {
  answers: EddQuestionnaireAnswerType[];
  category?: string;
  displayOrder?: number;
  id: string;
  isMandate?: boolean;
  question: string;
  questionAr?: string;
  status?: 'ACTIVE' | 'INACTIVE';
};

export type GetEddQuestionnaireResType = {
  questions: EddQuestionnaireQuestionType[];
};

export type SaveEddQuestionnaireResponseType = {
  category?: string;
  questionnaireSaved?: boolean;
  partyUpdated?: boolean;
  amlockRisk?: string;
  isAmlockQuestionnaireCompleted?: boolean;
};

export type SaveEddQuestionnaireReqType = {
  category: string;
  responses: Array<{
    questionId: string;
    answerId: string;
  }>;
};

export interface EddQuestionnaireInterface {
  getQuestions(
    category: string
  ): Promise<{body: GetEddQuestionnaireResType} & APIResponseType>;

  saveResponses(
    req: SaveEddQuestionnaireReqType
  ): Promise<{body: SaveEddQuestionnaireResponseType} & APIResponseType>;
}
