// API service calls for the registrationThroughParent feature.
// Thin wrappers over the shared `urpay/api` layer, mirroring the legacy calls in
//   src/features/authentication/auth.registration.throughParent
//
// Scaffold note: signatures are final; verify the exact `API.API_Calls.*` method
// names against the legacy feature before wiring real navigation/logic.

import API from 'urpay/api';
import {
  CreateFamilyRequestReq,
  CreateARBFamilyRequestReq,
  CreateFamilyRequestRes,
  ConsumerContactsFilterRes,
  GetARBCustomerRes,
  GenerateOTPRes,
} from './types';

/** Detect whether a phone number belongs to an existing UrPay consumer. */
export const consumerContactsFilter = async (
  mobileContacts: string[],
): Promise<ConsumerContactsFilterRes> => {
  return API.API_Calls.General.consumerContactsFilter2({
    mobileContacts,
  }) as unknown as Promise<ConsumerContactsFilterRes>;
};

/** Look up an ARB (external family) customer by mobile number. */
export const getARBCustomer = async (
  mobileNumber: string,
): Promise<GetARBCustomerRes> => {
  return API.API_Calls.ARB.getARBCustomer({
    mobileNumber,
  }) as unknown as Promise<GetARBCustomerRes>;
};

/** Generate an OTP token (required only for the ARB request path). */
export const generateOTP = async (
  mobileNumber: string,
  purpose: string,
): Promise<GenerateOTPRes> => {
  return API.API_Calls.Authentication.generateOTP({
    mobileNumber,
    purpose,
  }) as unknown as Promise<GenerateOTPRes>;
};

/** Attach the OTP token to subsequent request headers (ARB path). */
export const setOtpTokenHeader = (otpToken: string): void => {
  API.setHeaderData({otpToken});
};

/** Create a standard UrPay LINK_TO_FAMILY request. */
export const createFamilyRequest = async (
  data: CreateFamilyRequestReq,
): Promise<CreateFamilyRequestRes> => {
  return API.API_Calls.FamilyRequest.createFamilyRequest(
    data as any,
  ) as unknown as Promise<CreateFamilyRequestRes>;
};

/** Create an ARB LINK_TO_EXTERNAL_FAMILY request. */
export const createARBFamilyRequest = async (
  data: CreateARBFamilyRequestReq,
): Promise<CreateFamilyRequestRes> => {
  return API.API_Calls.FamilyRequest.createARBFamilyRequest(
    data as any,
  ) as unknown as Promise<CreateFamilyRequestRes>;
};

/** Refresh the consumer upgrade rules after a successful request (success screen). */
export const getUpgradeConsumerRules = async (): Promise<{
  withError?: boolean;
  body: any;
}> => {
  return API.API_Calls.ConsumerMng.upgradeConsumerRules() as unknown as Promise<{
    withError?: boolean;
    body: any;
  }>;
};

export const getErrorMessage = (
  errorCode?: string,
  error?: any,
): string | {message: string; errorCode: string} => {
  return API.getErrorMessage(errorCode, error);
};
