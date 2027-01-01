import {
  CreateAutoTopupResType,
  FamilyProfileDetailsInquiryResType,
  GetAutoTopupsResType,
  GetFamilyMissionsReqType,
} from 'src/api/family.types';
import {
  FamilyMissionResType,
  FamilyTopupExecuteRequest,
  FamilyTopupExecuteResponse,
  FamilyTopupValidateRequest,
  FamilyTopupValidateResponse,
  FeeType,
  GetFamilyPermissionsReq,
  GetFamilyPermissionsRes,
  UpdateFamilyPermissionsReq,
  UpdateFamilyPermissionsRes,
  UpdateFamilyMemberStatusReq,
  UpdateFamilyMemberStatusRes,
  ManageFamilyProfileReq,
  ManageFamilyProfileRes,
  GetTierDetailsReq,
  GetTierDetailsRes,
} from './types';
import API from 'urpay/api';
import { AutoTopupModalContextData } from 'src/container/parentControlDashboard/autoTopup/autoTopupModal';
import { AutoTopupDetails } from '../types/familyMember';
/* ---------- Generate OTP ---------- */

export type GenerateOtpRequest = {
  mobileNumber: string;
  purpose: string;
  params: {
    sourceWalletNumber: string;
    AMOUNT: string;
    DATE_TIME: string;
  };
};

export type GenerateOtpResponse = {
  withError: boolean;
  errorCode?: string;
  body?: {
    OTPToken: string;
    OTPReference: string;
  };
};

/* ---------- Validate OTP ---------- */

export type ValidateOtpRequest = {
  purpose: string;
  mobileNumber: string;
  otp: string;
  otpRef: string;
  otpToken: string;
  params: {
    sourceWalletNumber: string;
    AMOUNT: string;
    DATE_TIME: string;
  };
};

export type ValidateOtpResponse = {
  withError: boolean;
  errorCode?: string;
  body?: {
    otpToken: string;
  };
};

/* ---------- VALIDATE TOPUP ---------- */

export const validateFamilyTopup = async (
  payload: FamilyTopupValidateRequest
): Promise<FamilyTopupValidateResponse> => {
  return API.API_Calls.Family.familyTopupValidate(payload);
};

/* ---------- EXECUTE TOPUP ---------- */

export const executeFamilyTopup = async (
  payload: FamilyTopupExecuteRequest
): Promise<FamilyTopupExecuteResponse> => {
  return API.API_Calls.Family.familyTopupExecute(payload);
};

/* ---------- GENERATE OTP ---------- */

export const generateOtp = async (
  payload: GenerateOtpRequest
): Promise<GenerateOtpResponse> => {
  return API.API_Calls.Authentication.generateOTP(payload);
};

/* ---------- VALIDATE OTP ---------- */

export const validateOtp = async (
  payload: ValidateOtpRequest
): Promise<ValidateOtpResponse> => {
  return API.API_Calls.Authentication.validateOTP(payload);
};

/* ---------- MISSIONS ---------- */

export const getFamilyMission = async (
  payload: GetFamilyMissionsReqType
): Promise<FamilyMissionResType> => {
  return API.API_Calls.Family.getFamilyMissions(payload) as Promise<FamilyMissionResType>;
};

export const createAutoTopup = async (payload: AutoTopupModalContextData): Promise<CreateAutoTopupResType> => {
  return API.API_Calls.Family.createAutoTopup(payload);
}

export const updateAutoTopupStatus = async (payload: AutoTopupDetails): Promise<GetAutoTopupsResType> => {
  return API.API_Calls.Family.updateAutoTopup(payload as any);
}

/* ---------- DELETE AUTO TOPUP ---------- */

export const deleteAutoTopup = async (payload: {id: string}): Promise<any> => {
  return API.API_Calls.Family.deleteAutoTopup(payload as any);
}

/* ---------- FAMILY PROFILE ---------- */

export const fetchFamilyProfile = async (): Promise<FamilyProfileDetailsInquiryResType> => {
  return API.API_Calls.Family.familyProfileDetailsInquiry({});
}
/* ---------- KID SETTINGS / PERMISSIONS ---------- */

export const getFamilyPermissions = async (
  payload: GetFamilyPermissionsReq
): Promise<GetFamilyPermissionsRes> => {
  return API.API_Calls.Family.getFamilyPermissions(payload as any) as unknown as Promise<GetFamilyPermissionsRes>;
};

export const updateFamilyPermissions = async (
  payload: UpdateFamilyPermissionsReq
): Promise<UpdateFamilyPermissionsRes> => {
  return API.API_Calls.Family.updateFamilyPermissions(payload as any) as Promise<UpdateFamilyPermissionsRes>;
};

export const updateFamilyMemberStatus = async (
  payload: UpdateFamilyMemberStatusReq
): Promise<UpdateFamilyMemberStatusRes> => {
  return API.API_Calls.Family.updateFamilyStatusMember(payload as any) as Promise<UpdateFamilyMemberStatusRes>;
};

export const manageFamilyProfile = async (
  payload: ManageFamilyProfileReq
): Promise<ManageFamilyProfileRes> => {
  return API.API_Calls.Family.familyProfileManage(payload as any) as unknown as Promise<ManageFamilyProfileRes>;
};

export const getTierDetails = async (
  payload: GetTierDetailsReq
): Promise<GetTierDetailsRes> => {
  return API.API_Calls.WalletManage.getTierDetails(payload as any) as Promise<GetTierDetailsRes>;
};
