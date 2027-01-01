import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useSelector} from 'react-redux';
import {getContactsList} from 'urpay/redux/redux.selectors';
import {useTranslation} from 'react-i18next';

export const useGetQattaMemberName = () => {
  const contacts = useSelector(getContactsList);
  const {t} = useTranslation();
  const getQattaMemberName = (
    memberMobile,
    isNameMasked,
    memberFirstName,
    memberLastName,
    memberNickName,
    isAvatar
  ) => {
    const contact = contacts?.find((v) => v.mobile === memberMobile);
    if (contact) {
      return contact.fullName;
    } else if (memberNickName) return memberNickName;
    else if (
      (!isNameMasked || !memberNickName) &&
      !isNameMasked &&
      (memberFirstName !== null || memberLastName !== null)
    )
      return `${memberFirstName || ''} ${memberLastName || ''}`.trim();
    else if (memberMobile !== null && !isAvatar) {
      return memberMobile;
    } else return t('QattaN.Anonymous.Label');
  };
  return {
    getQattaMemberName,
  };
};
