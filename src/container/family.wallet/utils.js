// @flow

import getTestId from 'urpay/utils/getTestId';
import type {
  AutoTopupMonthlyDay,
  FamilyWalletAutoTopupSchedule,
} from './FamilyWalletAutoTopup/types';

import i18n from '../../i18next/i18n';
import {Util} from '../../util';
import {searchSavedContacts} from 'urpay/utils/FUNC/contactUtils';
import languageUtil from 'urpay/utils/languageUtil';

export const getScheduleDescription = (
  schedule: FamilyWalletAutoTopupSchedule,
  autoTopupMonthDays: Array<AutoTopupMonthlyDay>,
  hideDay?: boolean
): string => {
  const {recurringDate, recurringDay, time} = schedule;

  if (recurringDay) {
    return `${i18n.t('FamilyW.Dura2.Label2')} ${
      Util.Constants.AUTO_TOPUP_WEEK_DAYS.find((v) => v.value === recurringDay)
        .label
    } ${Util.Constants.AUTO_TOPUP_TIME.find((v) => v.value === time)?.label}`;
  }

  if (recurringDate) {
    return `${i18n.t('FamilyW.Dura2.Label2')} ${
      autoTopupMonthDays?.find((v) => v.value === recurringDate)?.label || ''
    } ${
      hideDay
        ? ''
        : Util.Constants.AUTO_TOPUP_TIME.find((v) => v.value === time)?.label
    }`.trim();
  }

  return `${i18n.t('FamilyW.Dura2.Label2')} ${
    Util.Constants.AUTO_TOPUP_TIME.find((v) => v.value === time)?.label
  }`;
};

export const checkDisplayProfilePic = (picture, isShowPic) => {
  return picture && picture !== 'undefinedundefined' && isShowPic;
};

export const getAvatarName = (user) => {
  const kidName = getKidName(user);

  const fullNameAr = user?.nameAr?.fullName;
  const fullNameEn = user?.nameEn?.fullName;

  const name = i18n.language === 'ar' ? fullNameAr : fullNameEn;

  return kidName || name || fullNameEn || fullNameAr;
};

export const getKidName = (
  dataObject,
  propertyName = {ar: 'nameAr', en: 'nameEn'}
) => {
  try {
    // if name is saved in contacts return the name from the contact
    let name = searchSavedContacts(dataObject?.mobileNumber);
    if (name) {
      return name;
    }

    // else if name is not saved in the contacts
    // return the name from the wallet management system
    let property = languageUtil.translate(propertyName);

    let kidName =
      `${dataObject?.[property]?.firstName}  ${dataObject?.[property]?.familyName}` ??
      '';

    return kidName;
  } catch (error) {
    console.error(error);
    return '';
  }
};

export const getMemberAvatar = (user) => {
  if (checkDisplayProfilePic(user?.profilePicture, user?.showProfilePicture)) {
    return Util.Functions.GetProfileImageURI(user?.profilePicture);
  }

  return getAvatarName(user);
};
