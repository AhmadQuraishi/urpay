import API from 'urpay/api';
import {
  GetFamilyRequestsReq,
  GetFamilyRequestsRes,
  UpdateFamilyRequestReq,
  UpdateFamilyRequestRes,
  UpdateFamilyMemberKYCReq,
  UpdateFamilyMemberKYCRes,
} from './types';

export const getFamilyRequests = async (
  params: GetFamilyRequestsReq,
): Promise<GetFamilyRequestsRes> => {
  return API.API_Calls.FamilyRequest.getFamilyRequests(params as any) as unknown as Promise<GetFamilyRequestsRes>;
};

export const updateFamilyRequest = async (
  params: UpdateFamilyRequestReq,
): Promise<UpdateFamilyRequestRes> => {
  return API.API_Calls.FamilyRequest.updateFamilyRequest(params as any) as unknown as Promise<UpdateFamilyRequestRes>;
};

export const updateFamilyMemberKYC = async (
  params: UpdateFamilyMemberKYCReq,
): Promise<UpdateFamilyMemberKYCRes> => {
  return API.API_Calls.Family.updateFamilyMemberKYC(params as any) as unknown as Promise<UpdateFamilyMemberKYCRes>;
};

export const getUpgradeConsumerRules = async (): Promise<{body: any}> => {
  return API.API_Calls.ConsumerMng.upgradeConsumerRules() as unknown as Promise<{body: any}>;
};

export const getErrorMessage = (errorCode?: string, error?: any): string | {message: string; errorCode: string} => {
  return API.getErrorMessage(errorCode, error);
};
