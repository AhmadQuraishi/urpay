import moment from 'moment';
import i18n from 'src/i18next/i18n';
import { Util } from 'src/util';
import { dateFormatter } from 'src/util/dateUtil';
import languageUtil from 'src/util/languageUtil';

import type { ConsentDetails, ConsentListItem } from '../types';
import {
  OPEN_BANKING_DASHBOARD_STATUS,
  OPEN_BANKING_DASHBOARD_STATUS_API,
} from './constants';

export type ConsentsListPage = {
  consentLists: ConsentListItem[];
  count?: number;
  lastRecord: boolean;
};

const translate = (ar?: string, en?: string): string =>
  languageUtil.GetVariableTranslation({ ar, en });

const formatDate = (date?: string, format = Util.Constants.DATE_FORMAT) =>
  date ? dateFormatter(date, false, format) : '';

// Authorized/Active consents map off the `Status` field - `ConsentFlags` can
// carry "Activated" alongside it, which has no entry in
// OPEN_BANKING_DASHBOARD_STATUS and would otherwise leak through as a raw,
// untranslated flag string. Every other status prefers the flag (e.g.
// Revoked/Expired) and falls back to `Status` when there's no flag.
export const getConsentStatus = (consent: any): string => {
  if (
    consent?.Status === OPEN_BANKING_DASHBOARD_STATUS_API.AUTHORIZED ||
    consent?.Status === OPEN_BANKING_DASHBOARD_STATUS_API.ACTIVE
  ) {
    return (
      OPEN_BANKING_DASHBOARD_STATUS[consent?.Status?.toUpperCase()] ??
      consent?.Status
    );
  }
  const lastConsentFlag =
    consent?.ConsentFlags?.[consent.ConsentFlags.length - 1];
  return lastConsentFlag
    ? OPEN_BANKING_DASHBOARD_STATUS[lastConsentFlag?.toUpperCase()] ??
        lastConsentFlag
    : OPEN_BANKING_DASHBOARD_STATUS[consent?.Status?.toUpperCase()] ??
        consent?.Status;
};

// Keeps only the last digits visible ("**** 1234"); empty when there's no value.
export const maskAccountNumber = (
  value?: string | number | null,
  visibleDigits: number = 4
): string => {
  if (value === undefined || value === null || value === '') {
    return '';
  }
  return `**** ${String(value).slice(-visibleDigits)}`;
};

// Minutes elapsed since the given date (NaN when the date can't be parsed).
export const getMinutesSince = (dateVal: any): number =>
  moment().diff(moment(dateVal), 'minutes');

export const getLastUpdateLabel = (dateVal: any): string => {
  const diffMinutes = getMinutesSince(dateVal);
  return diffMinutes < 60
    ? i18n.t('LastUpdated.Label1', { duration: diffMinutes })
    : dateFormatter(dateVal, false, 'DD/MM/YYYY HH:mm');
};

// Consent approval screen (/account-consents/details) - camelCase payload.
export const getConsentTermsDetails = (body: any): ConsentDetails => {
  const { consentData, customerData, xConsentToken } = body ?? {};

  return {
    xConsentToken,
    consentId: consentData?.consentId,
    ttpName: translate(
      consentData?.TPPInfo?.TPPNameArabic,
      consentData?.TPPInfo?.TPPNameEnglish
    ),
    logo: consentData?.TPPInfo?.TPPLogo,
    startingDate: formatDate(consentData?.creationDateTime),
    endDate: formatDate(consentData?.expirationDateTime),
    currentAccount: customerData?.wallets?.[0]?.walletNumber || '',
    expiryDate: formatDate(customerData?.poiDetails?.poiExpiryDate),
    sponsorTppName: consentData?.SponsoredTPP?.TradingName,
    fourthPartyName: consentData?.PSU2Info?.tradingName,
    purpose: consentData?.PurposeList?.map?.((item: any) =>
      translate(item?.DescArabic, item?.DescEnglish)
    ),
    mainExpandTitle: consentData?.dataGroupsList?.map?.((item: any) => ({
      title: translate(item?.dataGroupNameArabic, item?.dataGroupNameEnglish),
      moreDetails: item?.permissionsList?.map?.((detail: any) => ({
        id: detail?.PermissionName,
        name: translate(
          detail?.PermissionDescriptionArabic,
          detail?.PermissionDescriptionEnglish
        ),
      })),
    })),
  };
};

// Connected service details (dashboard /{consentId}/details) - PascalCase payload.
export const getSharedTermsDetails = (
  consentData: any = {}
): ConsentDetails => ({
  xConsentToken: consentData?.xConsentToken,
  consentId: consentData?.ConsentId,
  ttpName: translate(
    consentData?.TPPInfo?.TPPNameArabic,
    consentData?.TPPInfo?.TPPNameEnglish
  ),
  logo: consentData?.TPPInfo?.TPPLogo,
  startingDate: formatDate(consentData?.CreationDateTime),
  endDate: formatDate(consentData?.ExpirationDateTime),
  currentAccount: '',
  revokedBy: consentData?.RevokedBy,
  sponsorTppName: consentData?.SponsoredTPP?.TradingName,
  fourthPartyName: consentData?.PSU2Info?.TradingName,
  purpose: consentData?.PurposeList?.map?.((item: any) =>
    translate(item?.DescArabic, item?.DescEnglish)
  ),
  mainExpandTitle: consentData?.DataGroupsList?.map?.((item: any) => ({
    title: translate(item?.DataGroupNameArabic, item?.DataGroupNameEnglish),
    moreDetails: item?.PermissionsList?.map?.((detail: any) => ({
      id: detail?.PermissionName,
      name: translate(
        detail?.PermissionDescriptionArabic,
        detail?.PermissionDescriptionEnglish
      ),
    })),
  })),
});

export const getConsentsListPage = (
  body: any,
  pagination: any = {}
): ConsentsListPage => {
  return {
    consentLists: (body?.ConsentsList ?? []).map(
      (consent: any): ConsentListItem => ({
        consentId: consent?.ConsentId,
        status: getConsentStatus(consent),
        ttpName: translate(
          consent?.TPPInfo?.TPPNameArabic,
          consent?.TPPInfo?.TPPNameEnglish
        ),
        creationDate: formatDate(consent?.CreationDateTime, 'DD/MM/YYYY'),
        logo: consent?.TPPInfo?.TPPLogo,
        endDate: formatDate(consent?.ExpirationDateTime, 'DD/MM/YYYY'),
        lastUpdate: getLastUpdateLabel(consent?.StatusUpdateDateTime),
        statusUpdateDate: consent?.StatusUpdateDateTime,
      })
    ),
    count: pagination?.TotalRecords,
    lastRecord: pagination?.LastRecord === true,
  };
};
