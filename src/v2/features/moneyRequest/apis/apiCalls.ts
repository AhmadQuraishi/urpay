// @flow

import API from 'src/api';
import type {
  CreateMoneyRequestReqType,
  CreateMoneyRequestResType,
  CreateBulkMoneyRequestReqType,
  CreateBulkMoneyRequestResType,
  GetMoneyRequestListReqType,
  GetMoneyRequestListResType,
} from './types';

/**
 * MoneyRequest API Utilities
 * Wraps the existing MoneyRequest API calls with proper types
 */

/**
 * Create a single money request
 */
export const createMoneyRequest = async (
  req: CreateMoneyRequestReqType
): Promise<{body: CreateMoneyRequestResType} & {withError: boolean; errorCode?: string}> => {
  return API.API_Calls.MoneyRequest.moneyRequestCreate({
    amount: req.amount,
    currency: req.currency,
    receiverMobileNumber: req.receiverMobileNumber,
    nationality: req.nationality,
    requesterMobileNumber: req.requesterMobileNumber,
    requesterWalletNumber: req.requesterWalletNumber,
    transactionRequestType: req.transactionRequestType,
    transactionPurpose: req.transactionPurpose,
    transactionDescription: req.transactionDescription,
    receiverName: req.receiverName,
  });
};

/**
 * Create bulk money requests (multiple contacts)
 */
export const createBulkMoneyRequest = async (
  req: CreateBulkMoneyRequestReqType
): Promise<{body: CreateBulkMoneyRequestResType} & {withError: boolean; errorCode?: string}> => {
  return API.API_Calls.MoneyRequest.moneyRequestBulkCreate({
    transactionRequestType: req.transactionRequestType,
    transactionPurpose: req.transactionPurpose,
    transactionDescription: req.transactionDescription,
    requesterWalletNumber: req.requesterWalletNumber,
    requesterMobileNumber: req.requesterMobileNumber,
    subMoneyRequests: req.subMoneyRequests,
  });
};

/**
 * Get money request list (received or sent)
 */
export const getMoneyRequestList = async (
  req: GetMoneyRequestListReqType
): Promise<{body: GetMoneyRequestListResType} & {withError: boolean; errorCode?: string}> => {
  return API.API_Calls.MoneyRequest.moneyRequestListInquiry({
    limit: req.limit,
    offset: req.offset,
    onlyPending: req.onlyPending,
    requestUserRole: req.requestUserRole,
    requesterTerminalId: req.requesterTerminalId,
  });
};

/**
 * Validate contact (check if user is URPay user)
 */
export const validateContact = async (mobile: string): Promise<any> => {
  try {
    const response = await API.API_Calls.General.consumerContactsFilter2({
      mobileContacts: [mobile],
    });

    return {
      withError: false,
      body: {
        isURPay: !!response.body?.activeMobileContacts?.[0]?.productTierCode,
        tier: response.body?.activeMobileContacts?.[0]?.productTierCode,
      },
    };
  } catch (e: any) {
    return {
      withError: true,
      errorCode: e.errorCode,
      body: null,
    };
  }
};

/**
 * Get consumer profile details
 */
export const getConsumerProfileDisplayDetails = async (mobile: string): Promise<any> => {
  return API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
    mobile,
  });
};
