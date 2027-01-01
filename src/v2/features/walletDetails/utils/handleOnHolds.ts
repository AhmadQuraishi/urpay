import {Util} from 'urpay/utils/index';
import {HoldCreditTransaction, PendingHoldTransaction} from '../apis/types';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import i18n from 'src/i18next/i18n';
import languageUtil from 'urpay/utils/languageUtil';

export const mappingOnHold = (
  data: PendingHoldTransaction[],
  type: 'INCOMING' | 'OUTGOING',
  AppStylesV2: any
) => {
  const newValues: ICellViewProps[] = data?.map((item) => {
    return {
      id: item.transactionRequestId,
      amount: item.amount.value,
      title: Util.Functions.GetTxnType(item.transactionRequestType, false),
      amountColor:
        type === 'OUTGOING'
          ? AppStylesV2.content_negative
          : AppStylesV2.content_positive,

    } as ICellViewProps;
  });
  return newValues;
};

export const mappingIncoming = (
  data: HoldCreditTransaction[],
  type: 'INCOMING' | 'OUTGOING',
  AppStylesV2: any
) => {
  const newValues: ICellViewProps[] = data?.map((item) => {
    return {
      id: item.counterpartPartyNameAr,
      amount: item.transactionAmount.value,
      title: {key:`AccountDetails.Hold.${item.lockType}`},
      subtitle: Util.Functions.DateTimeFormat(
        item.transactionDate,
        false,
        false,
        i18n.language as 'en' | 'ar',
        false
      ),
      status: languageUtil.translate({
        ar: item.counterpartPartyNameAr,
        en: item.counterpartPartyNameEn,
      }),
      amountColor:
        type === 'OUTGOING'
          ? AppStylesV2.content_negative
          : AppStylesV2.content_positive,
    } as ICellViewProps;
  });
  return newValues;
};



export const mappingOutgoingItem = (
  item: PendingHoldTransaction,
  type: 'INCOMING' | 'OUTGOING',
  AppStylesV2: any
) => {
    return {
      id: item?.transactionRequestId,
      amount: item?.amount?.value,
      title: Util.Functions.GetTxnType(item?.transactionRequestType, false),
      amountColor:
        type === 'OUTGOING'
          ? AppStylesV2.content_negative
          : AppStylesV2.content_positive,

    } as ICellViewProps;
  
};

export const mappingIncomingItem = (
  item: HoldCreditTransaction,
  type: 'INCOMING' | 'OUTGOING',
  AppStylesV2: any
) => { 
    return {
      id: item?.counterpartPartyNameAr,
      amount: item?.transactionAmount?.value,
      title: {key:`AccountDetails.Hold.${item?.lockType}`},
      subtitle: Util.Functions.DateTimeFormat(
        item?.transactionDate,
        false,
        false,
        i18n.language as 'en' | 'ar',
        false
      ),
      status: languageUtil.translate({
        ar: item?.counterpartPartyNameAr,
        en: item?.counterpartPartyNameEn,
      }),
      amountColor:
        type === 'OUTGOING'
          ? AppStylesV2.content_negative
          : AppStylesV2.content_positive,
    } as ICellViewProps;
};