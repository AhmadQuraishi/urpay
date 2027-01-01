import {FamilyRequestType, FamilyRequestStatus} from '../api/familyRequests/types';
import languageUtil from 'urpay/utils/languageUtil';
import { dateFormatter } from 'urpay/utils/dateUtil';

export const isDelinkType = (type?: FamilyRequestType): boolean => {
  return ['DELINK_FROM_FAMILY', 'DELINK_FROM_EXTERNAL_FAMILY'].includes(
    type as string,
  );
};

export const isChangeMobileType = (type?: FamilyRequestType): boolean => {
  return ['MOBILE_CHANGE', 'EXTERNAL_CHANGE_MOBILE'].includes(type as string);
};

export const isWalletLinkingType = (type?: FamilyRequestType): boolean => {
  return type === 'LINK_TO_FAMILY';
};

export const isDelinkOrMobileChange = (type?: FamilyRequestType): boolean => {
  return isDelinkType(type) || isChangeMobileType(type);
};

export const getRequestTypeName = (type?: FamilyRequestType): {key: string} => {
  if (isChangeMobileType(type)) {
    return {key: 'FWRevamp.LinkRequest.Label2'};
  } else if (isDelinkType(type)) {
    return {key: 'FWRevamp.LinkRequest.Label3'};
  }
  return {key: 'FWRevamp.LinkRequest.Label1'};
};

export const getUsername = (item?: {
  requesterFirstNameAr?: string;
  requesterFirstNameEn?: string;
} | null): string => {
  if (!item) return '';
  const state = {
    en: item.requesterFirstNameEn,
    ar: item.requesterFirstNameAr,
    hi: item.requesterFirstNameEn,
    ur: item.requesterFirstNameEn,
  };
  return languageUtil.translate(state);
};

export const formatRequestDate = (dateString?: string): string => {
  if (!dateString) return '';
  return dateFormatter(dateString, false);
};

export const formatRequestDateTime = (dateString?: string): string => {
  if (!dateString) return '';
  return dateFormatter(dateString, false);
};

export const getStatusTagType = (
  status?: FamilyRequestStatus,
): string => {
  switch (status) {
    case 'APPROVED':
    case 'VERIFIED':
      return 'completed';
    case 'REJECTED':
    case 'UNVERIFIED':
    case 'CANCELLED':
      return 'canceled';
    case 'PENDING':
      return 'pending';
    default:
      return 'pending';
  }
};

export const getStatusLabel = (
  status?: FamilyRequestStatus,
): {key: string} => {
  switch (status) {
    case 'APPROVED':
      return {key: 'Approved.Status'};
    case 'REJECTED':
      return {key: 'Rejected.Status'};
    case 'CANCELLED':
      return {key: 'Canceled.Status'};
    case 'VERIFIED':
      return {key: 'Verified.Status'};
    case 'UNVERIFIED':
      return {key: 'NotVerified.Status'};
    default:
      return {key: 'Pending.Status'};
  }
};

export const getSuccessMessageKey = (type?: FamilyRequestType): string => {
  if (isChangeMobileType(type)) return 'FWRevamp.Approved.SuccessMsg';
  if (isDelinkType(type)) return 'FWRevamp.DeRequest.SuccessMsg';
  return 'FamilyW.NewRequest.SuccessMsg2';
};

export const getCancelSuccessMessageKey = (type?: FamilyRequestType): string => {
  if (isChangeMobileType(type)) return 'FWRevamp.NewRequest.SuccessMsg';
  if (isDelinkType(type)) return 'FWRevamp.DelinkRequest.SuccessMsg';
  return 'FWRevamp.LinkRequest.SuccessMsg';
};

export const REJECT_REASON_CODES = {
  DONT_KNOW_PERSON: '1',
  WRONG_MOBILE: '2',
  OTHER: '3',
} as const;
