// @flow

import API from 'src/api';
import {unionBy} from 'lodash';
import i18n from 'src/i18next/i18n';

export const SetFamilyCall = async () => {
  try {
    const response = await API.API_Calls.Family.familyProfileDetailsInquiry({});
    if (response.withError === true) {
    }
    if (response.familyMembers === null) {
      return null;
    }
    return response.familyMembers;
  } catch (e) {
    console.error('familyProfileDetailsInquiry', e);
  }
};

export const GetMostFrequent = async (walletId) => {
  try {
    const frequentContact =
      await API.API_Calls.General.consumerFrequentContactsDetailsInquir({
        walletId: walletId,
      });
    if (frequentContact.withError === true) {
    } else {
      let newData = frequentContact.body.contacts.splice(0, 5);
      newData = unionBy(newData, (x) => x.otherWalletId);
      return newData.map((r) => ({
        ...r,
        fullName:
          i18n.language === 'ar' ? r.otherWalletNameAr : r.otherWalletNameEn,
        isURPay: true,
      }));
    }
  } catch (e) {
    console.error('consumerFrequentContactsDetailsInquir', e);
  }
};

export const GetTransactionsList = async (walletId) => {
  try {
    const response = await API.API_Calls.Transfers.transactionHistory({
      offset: 0,
      limit: 3,
      walletNum: walletId,
    });
    if (response.withError !== true) {
      return response.body.transactions;
    }
  } catch (e) {
    console.error('transactionHistory', e);
    return [];
    //todo we have to check if the error is empty list
  }
};

export const RequestsReceived = async (requestUserRole, limit) => {
  try {
    const response = await API.API_Calls.MoneyRequest.moneyRequestListInquiry({
      limit: limit ?? 10,
      offset: 0,
      onlyPending: true,
      requestUserRole: requestUserRole,
    });

    if (response.withError === true) {
    } else {
      return {
        moneyRequests: response?.body?.moneyRequests,
        moneyRequestsCount: response?.body?.moneyRequestsCount,
      };
    }
  } catch (e) {
    if (e.errorCode === 'E430075') {
    } else {
      console.error('moneyRequestListInquiry', e);
    }
  }
};

// Money request summary

export const MoneyRequestSummary = async () => {
  try {
    const response = await API.API_Calls.MoneyRequest.moneyRequestSummary();

    if (response.withError === true) {
    } else {
      return {moneyRequestSummary: response?.body};
    }
  } catch (e) {
    if (e.errorCode === 'E430075') {
    } else {
      console.error('moneyRequestSummary', e);
    }
  }
};
