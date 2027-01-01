import API from 'urpay/api';
import {
  CreateARBFamilyRequestReq,
  CreateFamilyRequestReq,
  CreateFamilyRequestRes,
  GetFamilyRequestDetailsReq,
  GetFamilyRequestDetailsRes,
  GetFamilyRequestsReq,
  GetFamilyRequestsRes,
  UpdateFamilyMemberKYCReq,
  UpdateFamilyMemberKYCRes,
  UpdateFamilyRequestReq,
  UpdateFamilyRequestRes,
} from './types';

export const createFamilyRequest = async (
  params: CreateFamilyRequestReq,
): Promise<CreateFamilyRequestRes> => {
  return API.API_Calls.FamilyRequest.createFamilyRequest(
    params as any,
  ) as unknown as Promise<CreateFamilyRequestRes>;
};

export const createARBFamilyRequest = async (
  params: CreateARBFamilyRequestReq,
): Promise<CreateFamilyRequestRes> => {
  return API.API_Calls.FamilyRequest.createARBFamilyRequest(
    params as any,
  ) as unknown as Promise<CreateFamilyRequestRes>;
};

export const getFamilyRequests = async (
  params: GetFamilyRequestsReq,
): Promise<GetFamilyRequestsRes> => {
  return API.API_Calls.FamilyRequest.getFamilyRequests(
    params as any,
  ) as unknown as Promise<GetFamilyRequestsRes>;
};

export const getFamilyRequestsDetails = async (
  params: GetFamilyRequestDetailsReq,
): Promise<GetFamilyRequestDetailsRes> => {
  return API.API_Calls.FamilyRequest.getFamilyRequestsDetails(
    params as any,
  ) as unknown as Promise<GetFamilyRequestDetailsRes>;
};

export const updateFamilyRequest = async (
  params: UpdateFamilyRequestReq,
): Promise<UpdateFamilyRequestRes> => {
  return API.API_Calls.FamilyRequest.updateFamilyRequest(
    params as any,
  ) as unknown as Promise<UpdateFamilyRequestRes>;
};

export const updateFamilyMemberKYC = async (
  params: UpdateFamilyMemberKYCReq,
): Promise<UpdateFamilyMemberKYCRes> => {
  return API.API_Calls.FamilyRequest.updateFamilyMemberKYC(
    params as any,
  ) as unknown as Promise<UpdateFamilyMemberKYCRes>;
};

export const getUpgradeConsumerRules = async (): Promise<{body: any}> => {
  return API.API_Calls.ConsumerMng.upgradeConsumerRules() as unknown as Promise<{
    body: any;
  }>;
};

export const getErrorMessage = (
  errorCode?: string,
  error?: any,
): string | {message: string; errorCode: string} => {
  return API.getErrorMessage(errorCode, error);
};
