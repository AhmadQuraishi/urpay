// @flow

import type {APIHeaderType} from 'src/util/types';
import {SendGiftType} from 'urpay/redux/types';

/**
 * Gift Types and Themes (from Firebase)
 */
export type GiftThemeType = {
  themeId: string;
  themeImageURL: string;
  cardThemeColorCode: string;
  borderThemeColorCode: string;
  themeEnabled: boolean;
  coverImage: string;
};

export type GiftGallaryType = {
  order: string;
  giftTypeId: string;
  giftTypeKey: string;
  giftTypeEnabled: boolean;
  themes: GiftThemeType[];
};

/**
 * Contact Types
 */
export type ContactType = {
  id?: string;
  mobile: string;
  name: {
    ar: string;
    en: string;
  };
  firstName?: string;
  lastName?: string;
  middleName?: string;
  fullName?: string;
  mobileLabel?: string;
  email?: any[];
  img?: string;
  letterThum?: string;
  isURPay?: boolean;
  tier?: string;
  nationality?: string;
  partyId?: string;
  walletId?: string;
};

/**
 * Gift Request Types
 */
export type GiftStatus =
  | 'PENDING'
  | 'PENDING_INVITATION'
  | 'COMPLETED'
  | 'CLAIMED'
  | 'EXPIRED'
  | 'CANCELLED'
  | 'OPENED'
  | 'NOT_OPENED';

export type GiftRequestType = {
  requestId?: string;
  requesterName?: string;
  requesterLogo?: any;
  requesterMobileNumber?: string;
  receiverName?: string;
  receiverLogo?: string;
  receiverMobileNumber?: string;
  amount?: {value: number; currency: string};
  giftType?: string;
  giftTheme?: string;
  giftMessage?: string;
  status?: GiftStatus;
  expirationDateAndTime?: string;
  creationDateAndTime: string;
  claimDateAndTime?: any;
  lastUpdateDateAndTime?: string;
  giftSource: SendGiftType;
};

export type GiftRequestItemType = {
  id: string;
  giftRequestId: string;
  giftType: string;
  giftTheme: string;
  giftMessage: string;
  amount: number;
  currency: string;
  status: string;
  requesterName: string;
  requesterMobileNumber: string;
  requesterLogo: string;
  receiverName: string;
  receiverMobileNumber: string;
  receiverLogo: string;
  creationDateAndTime: string;
  expirationDateAndTime: string;
  claimDateAndTime: string;
  lastUpdateDateAndTime: string;
};

/**
 * API Request Types
 */
export type ValidateWalletContactReqType = {
  targetMobileNumber: string;
  transactionRequestType: string;
};

export type ValidateGiftRequestReqType = {
  currency: string;
  value: number;
  giftMessage: string;
  giftTheme: string;
  giftType: string;
  sourceWalletNumber: string;
  targetMobileNumber: string;
  transactionRequestType: string;
};

export type CreateGiftRequestReqType = {
  currency: string;
  value: number;
  giftMessage: string;
  giftTheme: string;
  giftType: string;
  sourceWalletNumber: string;
  targetMobileNumber: string;
  transactionRequestType: string;
};

export type GetGiftRequestReqType = {
  limit: number;
  offset: number;
  onlyPending: boolean;
  requestUserRole: 'RECEIVER' | 'REQUESTER';
  isAllRequestsCountRequired?: boolean;
  sortByDate?: boolean;
};

/**
 * API Response Types
 */
export type ValidateWalletContactResType = {
  isAllowedTransaction: boolean;
};

export type ValidateGiftRequestResType = {
  isValid: boolean;
};

export type CreateGiftRequestResType = {
  giftRequestId: string;
  transactionId: string;
  requestId?: string;
};

export type GetGiftRequestResType = {
  giftRequests: GiftRequestType[];
  giftRequestsCount: number;
};
