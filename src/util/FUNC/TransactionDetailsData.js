// @flow
import {Util} from '../index';
import {RootReducer} from '../../../App';
import i18n from '../../i18next/i18n';
import moment from 'moment/moment';
import Constants from '../constants';
import type {TransactionDetailsType} from '../types';
import {searchSavedContacts} from './contactUtils';
import languageUtil from '../languageUtil';
import React from 'react';
import TransactionDetailsReference from 'src/container/transfer/component/TransactionDetailsReference';
import {
  H2HExternalStateMapping,
  TFMapping,
  WUMapping,
} from 'src/util/FUNC/TransactionType';
import {getMoneyTransferWalletName} from './trasactionUtils';

const isNotNull = (value) => !!value;

export const GetTransactionDetailsData = (
  txnData: any,
  FunctionsObj
): TransactionDetailsType => {
  let dateTimeFormat;
  let finalData: TransactionDetailsType;
  let txnReqType,
    txnType,
    receiverSenderLabel,
    receiverSenderValue,
    receiverSenderBottomContainerLabel,
    isExpense,
    contact,
    actionList,
    merchantName,
    newName;

  let optimizedContacts = RootReducer.getState().OptimizedContacts;
  const counterpartPartyName = languageUtil.translate({
    ar: txnData.counterpartPartyNameAr,
    en: txnData.counterpartPartyNameEn,
  });
  isExpense =
    !txnData?.checkSplit?.alreadySplitted && txnData?.checkSplit?.showSplit;
  switch (txnData.transactionRequestType) {
    //done translation
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE: //fixed originalLocalValue
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET:
      contact = searchSavedContacts(txnData.counterpartMobileNumber);
      newName = contact !== undefined ? contact : counterpartPartyName;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderValue = newName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: receiverSenderLabel,
          //   value1: receiverSenderValue,
          // },
          {
            key1: i18n.t('transactions.note'),
            value1: txnData.transactionDescription || '---',
          },
          {
            key1: receiverSenderBottomContainerLabel,
            value1: txnData.counterpartMobileNumber,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
          ...(txnData.showSurvey === true ? [Constants.ACTIONS_LIST.RATE] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PYRL_BANK:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PYRL_SARIE:
      contact =
        optimizedContacts !== undefined
          ? optimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      newName = contact !== undefined ? contact : counterpartPartyName;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      ((txnReqType = FunctionsObj.GetTxnType(txnData.transactionRequestType)),
        (txnType = i18n.t(`transactions.${txnData.transactionType}`)));
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderValue = newName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          ...(txnData.transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.PYRL_SARIE
            ? [
                {
                  key1: i18n.t('transactions.uniqueTransactionIdentifier'),
                  value1: txnData?.UTI,
                },
              ]
            : []),
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
          ...(txnData.showSurvey === true ? [Constants.ACTIONS_LIST.RATE] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.NGO_FOOD_PICKUP:
      newName = txnData.counterpartBeneficiaryName;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderValue = newName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: receiverSenderLabel,
            value1: newName,
          },
          // {
          //   key1: i18n.t('transactions.note'),
          //   value1: txnData.transactionDescription || '---',
          // },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
          ...(txnData.showSurvey === true ? [Constants.ACTIONS_LIST.RATE] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY: //fixed originalLocalValue
      // contact = _.find(reduxState.ContactsList, {
      //   mobile: txnData.counterpartMobileNumber,
      // });
      contact =
        optimizedContacts !== undefined
          ? optimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      newName = contact !== undefined ? contact.fullName : counterpartPartyName;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');

      receiverSenderValue = newName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.merchantName'),
            value1: txnData.cardMerchantName,
          },

          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: receiverSenderLabel,
            value1: receiverSenderValue,
          },
          {
            key1: receiverSenderBottomContainerLabel,
            value1: txnData.counterpartMobileNumber,
          },
        ],
        bottomContainer: [
          {
            key1: i18n.t('transactions.amountIn'),
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(txnData.amount.originalLocalCurrency)}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: i18n.t('transactions.feesIn'),
            value1: `${FunctionsObj.ChangeCurrency(txnData.feeAmount.currency)}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: i18n.t('transactions.vatIn'),
            value1: `${FunctionsObj.ChangeCurrency(txnData.feeAmount.currency)}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST: //fixed originalLocalValue
      // contact = _.find(reduxState.ContactsList, {
      //   mobile: txnData.counterpartMobileNumber,
      // });
      contact =
        optimizedContacts !== undefined
          ? optimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      newName = contact !== undefined ? contact : counterpartPartyName;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');

      receiverSenderValue = newName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          // {
          //   key1: i18n.t('transactions.merchantName'),
          //   value1: txnData.cardMerchantName,
          // },

          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: receiverSenderLabel,
          //   value1: receiverSenderValue,
          // },
          {
            key1: receiverSenderBottomContainerLabel,
            value1: txnData.counterpartMobileNumber,
          },
        ],
        bottomContainer: [
          {
            key1: i18n.t('transactions.amountIn'),
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: i18n.t('transactions.feesIn'),
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: i18n.t('transactions.vatIn'),
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SOCIAL_EXPENSE: //fixed originalLocalValue
      optimizedContacts = RootReducer.getState().OptimizedContacts;
      contact =
        optimizedContacts !== undefined
          ? optimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      newName = contact !== undefined ? contact : counterpartPartyName;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');

      receiverSenderValue = newName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          // {
          //   key1: i18n.t('transactions.merchantName'),
          //   value1: txnData.cardMerchantName,
          // },

          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: i18n.t('transactions.note'),
          //   value1: txnData.transactionDescription || '---',
          // },
          {
            key1: receiverSenderBottomContainerLabel,
            value1: txnData.counterpartMobileNumber,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')} `,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')} `,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount: txnData.amount.value,
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY: //fixed originalLocalValue
      // reduxState = RootReducer.getState();
      // contact = _.find(reduxState.ContactsList, {
      //   mobile: txnData.counterpartMobileNumber,
      // });
      // newName =
      //   contact !== undefined
      //     ? contact.fullName
      //     : i18n.language === 'en'
      //     ? txnData.counterpartPartyNameEn
      //     : txnData.counterpartPartyNameAr;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      // const reduxState: ReducerTypes = RootReducer.getState();
      // const contact = _.find(reduxState.ContactsList, {
      //   mobile: txnData.counterpartMobileNumber,
      //   isURPay: true,
      // });

      // receiverSenderValue = newName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          // {
          //   key1: i18n.t('transactions.merchantName'),
          //   value1: txnData.cardMerchantName,
          // },

          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: receiverSenderBottomContainerLabel,
            value1: txnData.counterpartMobileNumber,
          },
        ],
        bottomContainer: [
          {
            key1: i18n.t('transactions.amountIn'),
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: i18n.t('transactions.feesIn'),
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: i18n.t('transactions.vatIn'),
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM_REVERSAL: //fixed originalLocalValue
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM_AUTO_REVERSAL:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderValue = counterpartPartyName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },

          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    //done translation
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST: //fixed originalLocalValue
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderValue = counterpartPartyName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: receiverSenderLabel,
            value1: receiverSenderValue,
          },
          // {
          //   key1: receiverSenderBottomContainerLabel,
          //   value1: txnData.counterpartMobileNumber,
          // },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    //done translation
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR: //fixed originalLocalValue
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderValue = counterpartPartyName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: receiverSenderLabel,
            value1: receiverSenderValue,
          },
          // {
          //   key1: receiverSenderBottomContainerLabel,
          //   value1: txnData.counterpartMobileNumber,
          // },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            name: name,
            date: dateTimeFormat,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;

    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER: //fixed originalLocalValue
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA:
    //done translation
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: i18n.t('transactions.addMoney'),
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: i18n.t('transactions.method'),
            value1: txnReqType,
          },
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
        ],
        bottomContainer: [
          {
            key1: i18n.t('transactions.cardEndingWith'),
            value1: `${txnData.maskedPAN}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            date: dateTimeFormat,
            type: txnReqType,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    //done translation
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY: //fixed originalLocalValue
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: i18n.t('transactions.addMoney'),
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: i18n.t('transactions.method'),
            value1: txnReqType,
          },
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER:
      dateTimeFormat = moment(txnData.transactionDateAndTime)
        .locale(i18n.language === 'en' ? 'en' : 'ar')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      // As per discussion in DW-77084 only show cancel button for Cash Pickup and Available to Pickup transactions all other previous options are deleted now.
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: i18n.t('musand.musand'),
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('Transactions.ReceiverName'),
            value1: languageUtil.translate({
              en: txnData.counterpartPartyNameEn,
              ar: txnData.counterpartPartyNameAr,
            }),
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: i18n.t('Musaned.LaborDetails.Label13'),
            value1:
              Util.Functions.MoneyFormat(
                txnData.musanedResponse?.salaryAmount
              ) +
              ' ' +
              FunctionsObj.ChangeCurrency('SAR'),
          },
          {
            key1: i18n.t('Musaned.LaborDetails.Label12'),
            value1:
              Util.Constants.MUSANED_SALARY_TYPES_TRANSLATIONS[
                txnData.musanedResponse?.salaryType
              ],
          },
          /*txnData.musanedResponse?.salaryType === 'DEDUCTED' ||
          (txnData.musanedResponse?.salaryType === 'FULL' &&
            txnData.musanedResponse?.salaryDates?.length > 0)
            ? {
                key1: i18n.t('Musaned.LaborDetails.Label15'),
                value1: moment(
                  txnData.musanedResponse?.salaryDates[0],
                  'YYYY-MM'
                ).format('MMM'),
              }
            : undefined,
          txnData.musanedResponse?.salaryType ===
            Util.Constants.MUSANED_SALARY_TYPES.ADVANCED &&
          txnData.musanedResponse?.salaryDates?.length > 0
            ? {
                key1: i18n.t('Musaned.SalaryMon1.Label1'),
                value1: [
                  txnData.musanedResponse?.salaryDates[0],
                  txnData.musanedResponse?.salaryDates[
                    txnData.musanedResponse?.salaryDates?.length - 1
                  ],
                ]
                  .map((v) => moment(v, 'YYYY-MM').format('MMM, YYYY'))
                  .join(' - '),
              }
            : undefined,// Removing this as per the comments from Emad */
          !!txnData.musanedResponse?.justification &&
          txnData.musanedResponse?.salaryType === 'DEDUCTED'
            ? {
                key1: i18n.t('Musaned.TransDet.Label11'),
                value1: txnData.musanedResponse?.justification,
              }
            : undefined,
          !!txnData.musanedResponse?.justification &&
          txnData.musanedResponse?.salaryType === 'OTHERS'
            ? {
                key1: i18n.t('Musaned.TransDet.Label13'),
                value1: txnData.musanedResponse?.justification,
              }
            : undefined,
          !!txnData.musanedResponse?.description && {
            key1: i18n.t('Musaned.Deduction.Label7'),
            value1: txnData.musanedResponse?.description,
          },
          {
            key1: i18n.t('Transactions.VAT'),
            value1:
              Util.Functions.MoneyFormat(txnData.vatAmount?.value) +
              ' ' +
              FunctionsObj.ChangeCurrency('SAR'),
          },
          {
            key1: i18n.t('Transactions.Fees'),
            value1:
              Util.Functions.MoneyFormat(txnData.feeAmount?.value) +
              ' ' +
              FunctionsObj.ChangeCurrency('SAR'),
          },
          {
            key1: i18n.t('TotalAmount.Label'),
            value1:
              Util.Functions.MoneyFormat(
                txnData.musanedResponse?.transactionAmount
              ) +
              ' ' +
              FunctionsObj.ChangeCurrency('SAR'),
          },
        ].filter((v) => !!v),
        bottomContainer: [],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER,
          Constants.ACTIONS_LIST.RESEND,
        ],
        invoiceData: {
          vat: txnData.vatAmount?.value,
          total: txnData.amount?.value,
          type: i18n.t(
            `general.transactionRequestType.${txnData.transactionRequestType}`
          ),
          originalValue: txnData.originalLocalAmount?.value,
          fees: txnData.feeAmount?.value,
          txn: txnData.transactionReferenceId,
          currency: txnData.originalLocalAmount?.currency,
          timeStamp: dateTimeFormat,
        },
        sharedMessage: () => '',
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_WALLET_TRANSFER:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_ACCOUNT_DEPOSIT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.GLOBAL_WALLET_TRANSFER:
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );

      let mto,
        actionsList,
        totalDiscount,
        accountOrWalletNumber,
        externalReferenceLabel;

      const dateTimeFormatMTO = moment(
        txnData.internationalTransResponse.consumerTransactionInfo
          ?.transactionDateAndTime
      )
        .locale("en")
        .format(`DD MMM YYYY ${Util.Constants.TIME_FORMAT}`);

      const name = `${txnData.internationalTransResponse?.beneficiaryDetails?.beneficiary?.accountHolderName}`;
      const country =
        txnData.internationalTransResponse?.beneficiaryDetails?.beneficiary
          ?.countryCode;

      const sendTotalAmount =
        txnData.internationalTransResponse?.consumerTransactionInfo?.amount
          ?.value;
      const deliveryOption =
        txnData.internationalTransResponse?.beneficiaryDetails?.beneficiary
          ?.deliveryOption;
      const receivedCurrency =
        txnData.internationalTransResponse?.consumerTransactionInfo
          ?.originalAmount?.currency;
      const receivedAmount =
        txnData.internationalTransResponse?.consumerTransactionInfo
          ?.originalAmount?.value;
      const exchangeRate =
        txnData.internationalTransResponse?.consumerTransactionInfo
          ?.exchangeRateApplied;
      const totalSendFees =
        txnData.internationalTransResponse?.consumerTransactionInfo?.feeAmount
          ?.value;
      const vat =
        txnData.internationalTransResponse?.consumerTransactionInfo?.vatAmount
          ?.value;
      const sendValue =
        txnData.internationalTransResponse?.consumerTransactionInfo
          ?.originalLocalAmount?.value;
      const sendCurrency =
        txnData.internationalTransResponse?.consumerTransactionInfo
          ?.originalLocalAmount?.currency;
      const externalReferenceNo =
        txnData.internationalTransResponse?.consumerTransactionInfo
          ?.externalTransactionId;
      const referenceId =
        txnData.internationalTransResponse?.consumerTransactionInfo
          ?.transactionReferenceId;
      let transactionStatus =
        txnData.internationalTransResponse?.consumerTransactionInfo
          ?.externalTransactionStatus;
      let bankName =
        txnData.internationalTransResponse?.beneficiaryDetails
          ?.moneyTransferOperators?.hostToHost?.bank?.bankNameEn;
      let walletName =
        txnData.internationalTransResponse?.beneficiaryDetails
          ?.moneyTransferOperators?.moneyGram?.agentName;

      /* lagacy implmentation for cancel until
       isCancelEnabled flags is implemented for all MTOs in the backend
       as per discussion because of the conflict in release/5.24.0
       */
      const allowedToCancelLagacy =
        ['AVAIL', 'AVAILABLE', 'AFR', 'REJECTED'].includes(transactionStatus) &&
        deliveryOption === Util.Constants.MTO_DELIVERY_OPTIONS.CASH_PICKUP;

      const allowedToCancel =
        txnData?.internationalTransResponse?.enabledActions?.isCancelEnabled ||
        allowedToCancelLagacy;

      /* lagacy implmentation for amend until isEditEnabled
      flags is implemented for all MTOs in the backend
      as per discussion because of the conflict in release/5.24.0
       */
      const allowedToAmendLagacy =
        ['AVAIL', 'AVAILABLE'].includes(transactionStatus) &&
        [Util.Constants.MTO_DELIVERY_OPTIONS.CASH_PICKUP].includes(
          deliveryOption
        );

      const allowedToAmend =
        txnData?.internationalTransResponse?.enabledActions?.isEditEnabled ||
        allowedToAmendLagacy;

      const allowedToInquiry =
        txnData?.internationalTransResponse?.enabledActions?.isInquiryEnabled;
      let allowedToResolve;
      let allowedToReSend = ['RECVD', 'RECEIVED', 'DELIVERED'].includes(
        transactionStatus
      );

      const transfastPayoutLocation =
        FunctionsObj.getTransfastPayoutLocation(country);

      const allowedToPlayGame =
        !!txnData.internationalTransResponse?.campaignDetails &&
        txnData.internationalTransResponse?.campaignDetails.redemptionStatus ===
          Util.Constants.TRANSFER_GAME_REDEMPTION_STATUS.INITIATED;

      const showRewardStatus =
        [
          Util.Constants.TRANSFER_GAME_REDEMPTION_STATUS.PLAYED,
          Util.Constants.TRANSFER_GAME_REDEMPTION_STATUS.REDEEMED,
          Util.Constants.TRANSFER_GAME_REDEMPTION_STATUS.CANCELED,
        ].includes(
          txnData.internationalTransResponse?.campaignDetails?.redemptionStatus
        ) &&
        !(
          txnData.internationalTransResponse?.campaignDetails?.voucherName &&
          txnData.internationalTransResponse?.campaignDetails?.voucherValue ===
            0
        );

      let isInternalHold =
        ['PRCSS', 'PROCESSING'].includes(transactionStatus) &&
        txnData.MoreInfoNeededFlag !== true;

      switch (txnData.transactionRequestType) {
        case Util.Constants.TRANSACTION_REQUEST_TYPES.GLOBAL_WALLET_TRANSFER:
          if (
            txnData.internationalTransResponse?.consumerTransactionInfo
              ?.status === 'On_Hold'
          ) {
            transactionStatus = 'On_Hold';
          }
          allowedToResolve =
            transactionStatus ===
              Util.Constants.INTERNATIONAL_TRANSACTION_STATUS.PROCESSING &&
            !txnData.wuAdditionalInfo?.isFormSubmitted &&
            Util.Functions.IsItemEntitled('PG111221')?.entitled;
          bankName =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.westernUnion?.bankName;
          accountOrWalletNumber =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.westernUnion?.accountNumber ||
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.westernUnion?.mobile;
          mto = Util.Constants.TRANSFER_OPTIONS.WU;
          externalReferenceLabel = i18n.t('IntTransfer.ShareTrans.Label');
          isInternalHold =
            ['ONHOLD', 'On_Hold'].includes(transactionStatus) ||
            txnData.internationalTransResponse?.consumerTransactionInfo
              ?.status === 'On_Hold';
          actionsList = [
            Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER,
            ...(allowedToResolve === true
              ? [Constants.ACTIONS_LIST.RESOLVE]
              : []),
            ...(allowedToPlayGame ? [Constants.ACTIONS_LIST.PLAY_GAME] : []),
            ...(allowedToCancel ? [Constants.ACTIONS_LIST.WU_CANCEL] : []),
            ...(allowedToAmend? [Constants.ACTIONS_LIST.H2H_AMEND]: [])
          ];
          walletName = getMoneyTransferWalletName(txnData);
          break;
        case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT:
        case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER:
        case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER:
          if (
            txnData.internationalTransResponse?.consumerTransactionInfo
              ?.status === 'On_Hold'
          ) {
            transactionStatus = 'On_Hold';
          }
          allowedToResolve =
            transactionStatus ===
              Util.Constants.INTERNATIONAL_TRANSACTION_STATUS.PROCESSING &&
            !txnData.wuAdditionalInfo?.isFormSubmitted &&
            Util.Functions.IsItemEntitled('PG111221')?.entitled;
          bankName =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.westernUnion?.bankName;
          accountOrWalletNumber =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.westernUnion?.accountNumber ||
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.westernUnion?.mobile;
          mto = Util.Constants.TRANSFER_OPTIONS.WU;
          externalReferenceLabel = i18n.t('IntTransfer.ShareTrans.WULabel2');
          isInternalHold =
            ['ONHOLD', 'On_Hold'].includes(transactionStatus) ||
            txnData.internationalTransResponse?.consumerTransactionInfo
              ?.status === 'On_Hold';
          actionsList = [
            Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER,
            ...(allowedToResolve === true
              ? [Constants.ACTIONS_LIST.RESOLVE]
              : []),
            ...(allowedToPlayGame ? [Constants.ACTIONS_LIST.PLAY_GAME] : []),
            ...(allowedToCancel ? [Constants.ACTIONS_LIST.WU_CANCEL] : []),
          ];
          walletName =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.westernUnion?.walletFullName;

          break;
        case Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER:
          if (
            txnData.internationalTransResponse?.consumerTransactionInfo
              ?.status === 'On_Hold'
          ) {
            transactionStatus = 'On_Hold';
          }
          allowedToResolve =
            (isInternalHold ||
              transactionStatus ===
                Util.Constants.INTERNATIONAL_TRANSACTION_STATUS.PROCESSING) &&
            !txnData.transFastInfo?.isFormSubmitted;
          isInternalHold = ['ONHOLD' || 'On_Hold'].includes(transactionStatus);
          bankName =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.transfast?.bankName;
          mto = Util.Constants.TRANSFER_OPTIONS.TRANSFAST;
          totalDiscount = 0;
          externalReferenceLabel = i18n.t('InTransfer.ToTransFast.Label1');
          accountOrWalletNumber =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.transfast?.accountNumber ||
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.transfast?.mobile;
          actionsList = [
            Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER,
            ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
            ...(allowedToResolve === true
              ? [Constants.ACTIONS_LIST.RESOLVE]
              : []),
            ...(allowedToCancel === true
              ? [Constants.ACTIONS_LIST.TRANSFAST_CANCEL]
              : []),
            ...(allowedToAmend === true
              ? [Constants.ACTIONS_LIST.TRANSFAST_AMEND]
              : []),
            ...(allowedToPlayGame ? [Constants.ACTIONS_LIST.PLAY_GAME] : []),
          ];
          if (
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.transfast?.PayingBranchName &&
            deliveryOption === Util.Constants.MTO_DELIVERY_OPTIONS.MOBILE_WALLET
          ) {
            walletName =
              txnData.internationalTransResponse?.beneficiaryDetails
                ?.moneyTransferOperators?.transfast?.PayingBranchName;
          }

          break;
        case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
          try {
            if (
              txnData.internationalTransResponse?.consumerTransactionInfo
                ?.status === 'On_Hold'
            ) {
              transactionStatus = 'On_Hold';
            }
            isInternalHold =
              ['ONHOLD', 'On_Hold'].includes(transactionStatus) ||
              txnData.internationalTransResponse?.consumerTransactionInfo
                ?.status === 'On_Hold';
            allowedToResolve =
              ['PRCSS', 'PROCESSING'].includes(transactionStatus) &&
              ((txnData.internationalTransResponse?.enabledActions
                ?.isSenderResolveNeeded &&
                !txnData.moneyGramInfo?.isSenderResolved) ||
                (txnData.internationalTransResponse?.enabledActions
                  ?.isReceiverResolveNeeded &&
                  !txnData.moneyGramInfo?.isReceiverResolved));
            const moneyGramInfo = JSON.parse(
              txnData.internationalTransResponse?.beneficiaryDetails
                ?.moneyTransferOperators?.moneyGram?.dynamicFields
            );
            const bankNameArr = moneyGramInfo?.keyValuePair.filter((obj) =>
              Object.keys(obj).includes('BANKNAME')
            );
            if (bankNameArr?.length > 0) {
              bankName = bankNameArr[0]?.BANKNAME;
            }
            if (
              deliveryOption ===
              Util.Constants.MTO_DELIVERY_OPTIONS.MOBILE_WALLET
            ) {
              walletName = bankNameArr[0]?.BANKNAME;
            }
          } catch (error) {
            console.log(error);
          }

          mto = Util.Constants.TRANSFER_OPTIONS.MONEYGRAM;
          externalReferenceLabel = i18n.t('InTransfer.ToTrans.Label1', {
            value: i18n.t('beneficiaries.moneyGram'),
          });
          const dynamicField =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.moneyGram?.dynamicFields;
          const entries = (
            typeof dynamicField === 'string'
              ? JSON.parse(dynamicField)
              : dynamicField
          )?.keyValuePair;
          const walletNumber =
            entries && entries.length > 0
              ? entries.find((v) => {
                  const keys = Object.keys(v);
                  return keys[0] === 'accountNumber' || keys[0] === 'mobile';
                })
              : undefined;
          accountOrWalletNumber =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.moneyGram?.iban ||
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.moneyGram?.accountNumber ||
            walletNumber
              ? Object.values(walletNumber)[0]
              : undefined;
          actionsList = [
            Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER,
            ...(allowedToReSend === true
              ? [Constants.ACTIONS_LIST.RESEND]
              : []),
            ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
            ...(allowedToCancel === true
              ? [Constants.ACTIONS_LIST.CANCEL_TRANSFER]
              : []),
            ...(allowedToAmend === true
              ? [Constants.ACTIONS_LIST.MONEYGRAM_AMEND]
              : []),
            ...(allowedToResolve === true
              ? [Constants.ACTIONS_LIST.RESOLVE]
              : []),
            ...(txnData.showSurvey === true
              ? [Constants.ACTIONS_LIST.RATE]
              : []),
            ...(allowedToPlayGame ? [Constants.ACTIONS_LIST.PLAY_GAME] : []),
            Constants.ACTIONS_LIST.HELP_SUPPORT_INERNATIONAL,
          ];
          break;
        case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH:
        case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT:
        case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_WALLET_TRANSFER:
          mto = Util.Constants.TRANSFER_OPTIONS.H2H;
          externalReferenceLabel = i18n.t('InTransfer.H2HTranDS.Label7');
          transactionStatus =
            txnData.internationalTransResponse?.consumerTransactionInfo
              ?.externalState ||
            txnData.internationalTransResponse?.consumerTransactionInfo
              ?.externalTransactionStatus;
          accountOrWalletNumber =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.hostToHost?.accountNumber ||
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.hostToHost?.wallet?.walletNumber;
          walletName =
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.hostToHost?.wallet?.walletName ||
            txnData.internationalTransResponse?.beneficiaryDetails
              ?.moneyTransferOperators?.hostToHost?.walletOperatorName;

          actionsList = [
            Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER,
            ...(allowedToCancel === true
              ? [Constants.ACTIONS_LIST.H2H_CANCEL]
              : []),
            ...(allowedToAmend === true
              ? [Constants.ACTIONS_LIST.H2H_AMEND]
              : []),
            ...(allowedToInquiry === true
              ? [Constants.ACTIONS_LIST.H2H_INQUIRE]
              : []),
            ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
            ...(allowedToPlayGame ? [Constants.ACTIONS_LIST.PLAY_GAME] : []),
          ];
          break;
        case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH:
        case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_ACCOUNT_DEPOSIT:
          if (
            txnData.internationalTransResponse?.consumerTransactionInfo
              ?.status === 'On_Hold'
          ) {
            transactionStatus = 'On_Hold';
          }
          allowedToResolve =
            ['PRCSS', 'PROCESSING'].includes(transactionStatus) &&
            !txnData.riaInfo?.isFormSubmitted;
          isInternalHold =
            ['On_Hold'].includes(transactionStatus) ||
            txnData.internationalTransResponse?.consumerTransactionInfo
              ?.status === 'On_Hold';
          mto = Util.Constants.TRANSFER_OPTIONS.RIA;
          externalReferenceLabel = i18n.t('InTransfer.RiaMShare.Hint');
          accountOrWalletNumber =
            txnData.internationalTransResponse.beneficiaryDetails
              ?.moneyTransferOperators?.ria?.bankAccountNumber;
          actionsList = [
            Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER,
            ...(allowedToCancel === true
              ? [Constants.ACTIONS_LIST.CANCEL_TRANSFER]
              : []),
            ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
            ...(allowedToResolve === true
              ? [Constants.ACTIONS_LIST.RESOLVE]
              : []),
            ...(allowedToPlayGame ? [Constants.ACTIONS_LIST.PLAY_GAME] : []),
          ];
          break;
      }
      const payoutLocation =
        txnData.transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER &&
        deliveryOption === Util.Constants.MTO_DELIVERY_OPTIONS.CASH_PICKUP
          ? i18n.t('InTransfer.ToTransFast.Label2')
          : txnData.transactionRequestType ===
                Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM &&
              deliveryOption === Util.Constants.MTO_DELIVERY_OPTIONS.CASH_PICKUP
            ? i18n.t('InTransfer.ToTrans2.Label1')
            : bankName;

      finalData = {
        id: referenceId,
        topContainer: [
          !isInternalHold && {
            key1: externalReferenceLabel,
            value2: externalReferenceNo,
            copyable: true,
            value1: () => (
              <TransactionDetailsReference
                label={externalReferenceLabel}
                referenceNumber={externalReferenceNo}
              />
            ),
          },
          !isInternalHold &&
            txnData.transactionRequestType ===
              Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH && {
              key1: i18n.t('IntTransfer.ShareTransRia.Label1'),
              value2:
                txnData.internationalTransResponse?.consumerTransactionInfo
                  ?.additionalExternalTransactionId,
              copyable: true,
              value1: () => (
                <TransactionDetailsReference
                  label={i18n.t('IntTransfer.ShareTransRia.Label1')}
                  referenceNumber={
                    txnData.internationalTransResponse?.consumerTransactionInfo
                      ?.additionalExternalTransactionId
                  }
                />
              ),
            },
          {
            key1: i18n.t('InTransfer.ToTrans.Label2'),
            value1: FunctionsObj.GetTxnType(
              WUMapping[
                `${transactionStatus}_${txnData?.transactionRequestType}`
              ]
                ? WUMapping[
                    `${transactionStatus}_${txnData?.transactionRequestType}`
                  ]
                : H2HExternalStateMapping[
                      `${transactionStatus}_${deliveryOption}`
                    ]
                  ? H2HExternalStateMapping[
                      `${transactionStatus}_${deliveryOption}`
                    ]
                  : (TFMapping[transactionStatus] ?? transactionStatus)
            ),
          },
          {
            key1: i18n.t('InTransfer.ToTrans.Label3'),
            value1: dateTimeFormatMTO,
          },
          {
            key1: i18n.t('InTransfer.ToTrans.Label4'),
            value1: referenceId,
            copyable: true,
          },
        ].filter(isNotNull),
        bottomContainer: isInternalHold
          ? []
          : [
              country && {
                key1: i18n.t('InTransfer.ToTrans.Label5'),
                value1: FunctionsObj.getCountryNameFromCode(country),
              },
              bankName &&
                (deliveryOption !==
                  Util.Constants.MTO_DELIVERY_OPTIONS.MOBILE_WALLET ||
                  mto !== Util.Constants.TRANSFER_OPTIONS.MONEYGRAM) &&
                (deliveryOption !==
                  Util.Constants.MTO_DELIVERY_OPTIONS.CASH_PICKUP ||
                  mto === Util.Constants.TRANSFER_OPTIONS.H2H) && {
                  key1: i18n.t('IntTransfer.ShareTrans.Label8'),
                  value1: bankName,
                },
              deliveryOption ===
                Util.Constants.MTO_DELIVERY_OPTIONS.MOBILE_WALLET &&
                walletName && {
                  key1: i18n.t('IntTransfer.Confirmation.Label9'),
                  value1: walletName,
                },
              {
                key1: i18n.t('InTransfer.ToTrans.Label6'),
                value1: FunctionsObj.GetDeliveryOptionLabelValue(
                  country,
                  deliveryOption,
                  mto
                ),
              },
              deliveryOption ===
                Util.Constants.MTO_DELIVERY_OPTIONS.CASH_PICKUP && {
                key1: i18n.t('InTransfer.ToTrans.Label17'),
                value1:
                  mto === Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
                    ? i18n.t('InTransfer.ToTrans2.Label1')
                    : mto === Util.Constants.TRANSFER_OPTIONS.TRANSFAST &&
                        transfastPayoutLocation
                      ? i18n.t('IntTransfer.AtAnyBranch.Label', {
                          value: transfastPayoutLocation,
                        })
                      : mto === Util.Constants.TRANSFER_OPTIONS.TRANSFAST
                        ? i18n.t('InTransfer.ToTransFast.Label2')
                        : mto === Util.Constants.TRANSFER_OPTIONS.RIA
                          ? i18n.t('InTransfer.AnyRiaPayOutL.Label')
                          : mto === Util.Constants.TRANSFER_OPTIONS.WU
                            ? i18n.t(
                                'general.transactionRequestType.PAYOUTLOCATION_WESTERN_UNION'
                              )
                            : bankName +
                              ' ' +
                              i18n.t('IntTransfer.H2HPayout.Label1'),
              },
              accountOrWalletNumber && {
                key1:
                  deliveryOption ===
                  Util.Constants.MTO_DELIVERY_OPTIONS.MOBILE_WALLET
                    ? i18n.t('InTransfer.ToTrans.Label7')
                    : i18n.t('InTransfer.ToTrans.Label16'),
                value1: accountOrWalletNumber,
              },
              txnData.internationalTransResponse?.beneficiaryDetails
                ?.moneyTransferOperators?.moneyGram?.agentName && {
                key1: i18n.t('transactions.agentName'),
                value1:
                  txnData.internationalTransResponse?.beneficiaryDetails
                    ?.moneyTransferOperators?.moneyGram?.agentName,
              },
              {
                key1: i18n.t('InTransfer.ToTrans.Label8'),
                value1: name,
              },
              {
                key1: `${i18n.t('InTransfer.ToTrans.Label9')}`,
                value1: `${FunctionsObj.MoneyFormat(sendValue)} ${FunctionsObj.ChangeCurrency('SAR')}`,
              },
              exchangeRate && {
                key1: i18n.t('InTransfer.ToTrans.Label10'),
                value1: `1 \u{FDFC} = ${exchangeRate} ${receivedCurrency}`,
              },
              {
                key1: `${i18n.t('InTransfer.ToTrans.Label11')}`,
                value1: receivedAmount + ' ' + receivedCurrency,
              },
              showRewardStatus && {
                key1: `${i18n.t('InteGame.TransDet.Label1')}`,
                value1: Util.Functions.getRewardStatus(
                  txnData.internationalTransResponse?.campaignDetails
                    ?.redemptionStatus
                ),
                valueColor: Util.Functions.getRewardStatusColor(
                  txnData.internationalTransResponse?.campaignDetails
                    ?.redemptionStatus
                ),
              },
              showRewardStatus && {
                key1: `${i18n.t('InteGame.TransDet.Label2')}`,
                value1: `${FunctionsObj.MoneyFormat(
                  txnData.internationalTransResponse?.campaignDetails
                    ?.voucherValue
                )} ${FunctionsObj.ChangeCurrency('SAR')}`,
              },
              {
                key1: `${i18n.t('transactions.transferFees')}`,
                value1: `${Util.Functions.MoneyFormat(totalSendFees)} ${FunctionsObj.ChangeCurrency('SAR')}`,
              },
              {
                key1: `${i18n.t('InTransfer.ToTrans.Label13')}`,
                value1: `${Util.Functions.MoneyFormat(vat)} ${FunctionsObj.ChangeCurrency('SAR')}`,
              },
              totalDiscount > 0 && {
                key1: `${i18n.t('InTransfer.ToTrans.Label14')}`,
                value1: `${Util.Functions.MoneyFormat(totalDiscount)} ${FunctionsObj.ChangeCurrency('SAR')}`,
              },
              {
                key1: `${i18n.t('InTransfer.ToTrans.Label15')}`,
                value1: `${Util.Functions.MoneyFormat(sendTotalAmount)} ${FunctionsObj.ChangeCurrency('SAR')}`,
              },
            ].filter(isNotNull),
        actionsList: actionsList,
        invoiceData: {
          vat: vat,
          total: sendTotalAmount,
          type: txnReqType,
          originalValue: sendValue,
          fees: totalSendFees,
          txn: externalReferenceNo,
          currency: sendCurrency,
          timeStamp: dateTimeFormatMTO,
        },
        sharedMessage:
          txnData.transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM
            ? (name, fullname) =>
                i18n.t(
                  deliveryOption ===
                    Util.Constants.MTO_DELIVERY_OPTIONS.CASH_PICKUP
                    ? 'IntTransfer.ShareMG.AD'
                    : 'IntTransfer.ShareMG.S2W',
                  {
                    name: languageUtil.translate(name),
                    service: txnReqType,
                    deliveryOption: FunctionsObj.GetDeliveryOptionLabelValue(
                      country,
                      deliveryOption,
                      Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
                    ),
                    reference: referenceId,
                    sender: languageUtil.translate(fullname),
                    amount: receivedAmount + ' ' + receivedCurrency,
                    date: dateTimeFormatMTO,
                    status: FunctionsObj.GetTxnType(transactionStatus),
                    message:
                      '\n' + i18n.t('beneficiaries.messages.MGLocations'),
                  }
                )
            : (name) =>
                FunctionsObj.ShareTransaction({
                  date: dateTimeFormatMTO,
                  type: txnReqType,
                  name: name,
                  reference: externalReferenceNo,
                  amount: sendValue + ' ' + sendCurrency,
                  message:
                    deliveryOption ===
                      Util.Constants.MTO_DELIVERY_OPTIONS.CASH_PICKUP &&
                    mto === Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
                      ? i18n.t('beneficiaries.messages.MGLocations')
                      : '',
                  bankName,
                  walletName,
                  payoutLocation,
                  deliveryOption,
                  beneficiaryName: name,
                }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_SARIE: //fixed originalLocalValue
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderValue = txnData.remitterName;

      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.externalTransactionId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.uniqueTransactionIdentifier'),
            value1: txnData?.UTI,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: receiverSenderLabel,
          //   value1: receiverSenderValue,
          // },
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_REFUND: //fixed originalLocalValue
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderValue = counterpartPartyName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: receiverSenderLabel,
            value1: receiverSenderValue,
          },
          // {
          //   key1: receiverSenderBottomContainerLabel,
          //   value1: txnData.counterpartMobileNumber,
          // },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: i18n.t('transactions.originalReferenceNumber'),
            value1: txnData.parentTransactionReferenceNumber,
          },
          {
            key1: i18n.t('transactions.fees'),
            value1: i18n.t('transactions.free'),
          },
          {
            key1: i18n.t('transactions.vat'),
            value1: i18n.t('transactions.free'),
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.DEFAULT_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CLASSIC_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .PLATINUM_DIGITAL_CARD_ISSUANCE: //fixed originalLocalValue
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .PLATINUM_PHYSICAL_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .ALAHLI_PLATINUM_VISA_DIGITAL_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .ALAHLI_PLATINUM_VISA_PRINT_PHYSICAL_CARD:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PRINT_PHYSICAL_CARD:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .PLATINUM_VISA_PRINT_PHYSICAL_CARD:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      //add the new key for alahli card
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: i18n.t('transactions.issueCard'),
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: i18n.t('transactions.cardType'),
            value1: txnReqType,
          },
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
        ],
        bottomContainer: [
          ...(txnData.maskedPAN
            ? [
                {
                  key1: i18n.t('transactions.cardEndingWith'),
                  value1: `${txnData.maskedPAN}`,
                },
              ]
            : []),
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_LOAD: //fixed originalLocalValue
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_LOADING:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      // receiverSenderLabel =
      //   txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
      //     ? i18n.t('transactions.sender')
      //     : i18n.t('transactions.receiver');
      // receiverSenderBottomContainerLabel =
      //   txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
      //     ? i18n.t('transactions.sender')
      //     : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: i18n.t('transactions.accountLoading'),
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: i18n.t('transactions.amountIn'),
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
        ],
        bottomContainer: [
          // {
          //   key1: i18n.t('transactions.cardEndingWith'),
          //   value1: `*${txnData.cardSuffix}`,
          // },
          {
            key1: `${i18n.t('transactions.loadedAccount')}`,
            value1: FunctionsObj.ChangeCurrency(txnData.amount.currency),
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_UNLOAD: // fixed originalLocalValue
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      // receiverSenderLabel =
      //   txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
      //     ? i18n.t('transactions.sender')
      //     : i18n.t('transactions.receiver');
      // receiverSenderBottomContainerLabel =
      //   txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
      //     ? i18n.t('transactions.sender')
      //     : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType, //i18n.t('transactions.accountUnloading'),
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.unloadedAccount')} `,
            value1: FunctionsObj.ChangeCurrency(txnData.amount.currency),
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_ONUS: //fixed originalAmount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_VISA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PAY_CARD_ECOM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PAY_CARD_POS:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PAY_CARD_ATM:

    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_ECOM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_POS:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_ATM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_POS_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_POS_AUTH_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ECOM_AUTH_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_POS_REFUND_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ECOM_REFUND_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ECOM_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_ECOM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_POS_CLEARANCE:
      if (txnData.isValidForDispute) {
        if (txnData.claimId === null || txnData.claimId === undefined) {
          actionList = [
            Constants.ACTIONS_LIST.SHARE,
            Constants.ACTIONS_LIST.DISPUTE,
          ];
        } else {
          actionList = [Constants.ACTIONS_LIST.SHARE];
        }
      } else {
        actionList = [Constants.ACTIONS_LIST.SHARE];
      }
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      // case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYOUT:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      merchantName = txnData.cardAcceptorLocation?.split('~');
      if (merchantName !== undefined) {
        if (merchantName.length > 1) {
        } else {
          merchantName = txnData.cardAcceptorLocation?.split(' ');
        }
        merchantName = merchantName[0];
      }
      finalData = {
        id: txnData.transactionReferenceId,
        vpan: txnData.vpan,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType, //i18n.t('transactions.POSpurchase'),
          },
          {
            key1: i18n.t('transactions.merchantName'),
            value1: merchantName,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: i18n.t('transactions.issueCard'),
          //   value1: txnReqType,
          // },
          {
            key1: i18n.t('transactions.amountIn'),
            value1: `${FunctionsObj.MoneyFormat(txnData.amount.value)} (${FunctionsObj.ChangeCurrency(txnData.amount.currency)})`,
          },
        ],
        bottomContainer: [
          {
            key1: i18n.t('transactions.cardEndingWith'),
            value1: `${txnData.maskedPAN}`,
          },
          ...(txnData.claimId
            ? [
                {
                  key1: i18n.t('transactions.claimID'),
                  value1: txnData.claimId,
                },
              ]
            : []),
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        // actionsList: [
        //   Constants.ACTIONS_LIST.SHARE,
        // ],
        // Type: POS Purchase
        // Merchant Name
        // Category: Expense
        // Refernece Number
        // Date
        // Card Type: Virtual or Physical
        // Amount
        // Card Ending with
        // Fees in SAR
        // VAT in SAR
        actionsList: [
          ...actionList,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
          ...(txnData.showSurvey === true ? [Constants.ACTIONS_LIST.RATE] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.value,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(txnData.amount.currency),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS_CLEARANCE: //fixed originalAmount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_ATM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_POS_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_ECOM_CLEARANCE:
      if (txnData.isValidForDispute) {
        if (txnData.claimId === null || txnData.claimId === undefined) {
          actionList = [
            Constants.ACTIONS_LIST.SHARE,
            Constants.ACTIONS_LIST.DISPUTE,
          ];
        } else {
          actionList = [Constants.ACTIONS_LIST.SHARE];
        }
      } else {
        actionList = [Constants.ACTIONS_LIST.SHARE];
      }
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      // case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYOUT:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      merchantName = txnData.cardAcceptorLocation?.split('~');
      if (merchantName !== undefined) {
        if (merchantName.length > 1) {
        } else {
          merchantName = txnData.cardAcceptorLocation?.split(' ');
        }
        merchantName = merchantName[0];
      }
      finalData = {
        id: txnData.transactionReferenceId,
        vpan: txnData.vpan,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType, //i18n.t('transactions.POSpurchase'),
          },
          {
            key1: i18n.t('transactions.merchantName'),
            value1: merchantName,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: i18n.t('transactions.issueCard'),
          //   value1: txnReqType,
          // },
          {
            key1: i18n.t('transactions.amountIn'),
            value1: `${FunctionsObj.MoneyFormat(txnData.amount.value)} (${FunctionsObj.ChangeCurrency(txnData.amount.currency)})`,
          },
        ],
        bottomContainer: [
          {
            key1: i18n.t('transactions.cardEndingWith'),
            value1: `${txnData.maskedPAN}`,
          },
          ...(txnData.claimId
            ? [
                {
                  key1: i18n.t('transactions.claimID'),
                  value1: txnData.claimId,
                },
              ]
            : []),
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          ...actionList,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
          ...(txnData.showSurvey === true ? [Constants.ACTIONS_LIST.RATE] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.value,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(txnData.amount.currency),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.valueWithVatAndFee +
              txnData.amount.valueWithVatAndFeeCurrency,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WALLET_CASHBACK:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_CASHBACK: //fixed originalLocalValue
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WALLET_CASHBACK_REFUND:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        vpan: txnData.vpan,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: i18n.t('transactions.cardType'),
          //   value1: txnReqType,
          // },
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
        ],
        bottomContainer: [
          ...(txnData.maskedPAN !== null
            ? [
                {
                  key1: i18n.t('transactions.cardEndingWith'),
                  value1: `${txnData.maskedPAN}`,
                },
              ]
            : []),
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        // actionsList: [Constants.ACTIONS_LIST.SHARE,Constants.ACTIONS_LIST.DISPUTE],
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE: // fixed originalLocalValue
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_IPS:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_BANK:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
    txnReqType = i18n.t(`general.BankName.${txnData.transactionRequestType}`);
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        vpan: txnData.vpan,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: i18n.t(
              'general.transactionRequestType.COUT_BANK_COUT_SARIE'
            ),
          },
          {
            key1: i18n.t('LocalTrans.TransDetail.Label11'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          ...(txnData.transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE
            ? [
                {
                  key1: i18n.t('transactions.uniqueTransactionIdentifier'),
                  value1: txnData?.UTI,
                },
              ]
            : []),
          {
            key1: i18n.t('LocalTrans.TransDetail.Label4'),
            value1: txnData?.counterpartBeneficiaryName,
          },
          {
            key1: i18n.t('LocalTrans.TransDetail.Label5'),
            value1: `${txnData?.counterpartIBAN?.substr(
              0,
              4
            )} *** ${txnData?.counterpartIBAN?.substr(-4)}`,
          },
          {
            key1: i18n.t('transactions.note'),
            value1: txnData.transactionDescription || '---',
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },

          // {
          //   key1: i18n.t('transactions.cardType'),
          //   value1: txnReqType,
          // },
          {
            key1: i18n.t('transactions.amountIn'),
            value1: `${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)} ${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}`,
          },
        ],
        bottomContainer: [
          ...(txnData.maskedPAN !== null
            ? [
                {
                  key1: i18n.t('transactions.cardEndingWith'),
                  value1: `${txnData.maskedPAN}`,
                },
              ]
            : []),

          {
            key1: i18n.t('transactions.feesIn'),
            value1: `${FunctionsObj.MoneyFormat(txnData.feeAmount.value)} ${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.currency
            )}`,
          },
          {
            key1: i18n.t('transactions.vatIn'),
            value1: `${FunctionsObj.MoneyFormat(txnData.vatAmount.value)} ${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.currency
            )}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
          Constants.ACTIONS_LIST.RESEND_LOCAL_TRANSACTION,
          Constants.ACTIONS_LIST.HELP_SUPPORT_LOCAL,
        ],
        invoiceData: {
          vat: txnData?.vatAmount?.value,
          total: txnData?.amount?.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData?.amount?.originalLocalValue,
          fees: txnData?.feeAmount?.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        // actionsList: [Constants.ACTIONS_LIST.SHARE,Constants.ACTIONS_LIST.DISPUTE],
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            type: txnReqType,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
            beneficiaryName: txnData?.counterpartBeneficiaryName,
            ibanNumber: `${txnData?.counterpartIBAN?.substr(
              0,
              4
            )} *** ${txnData?.counterpartIBAN?.substr(-4)}`,
            date: dateTimeFormat,
            reference: txnData.transactionReferenceId,
            transactionRequestType: txnData.transactionRequestType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.REFUND_SARIE: //fixed originalLocalValue
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_REFUND_SARIE:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        vpan: txnData.vpan,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },

          // {
          //   key1: i18n.t('transactions.note'),
          //   value1: txnData.transactionDescription || '---',
          // },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: i18n.t('transactions.cardType'),
          //   value1: txnReqType,
          // },
          {
            key1: i18n.t('transactions.amountIn'),
            value1: `${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)} ${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}`,
          },
        ],
        bottomContainer: [
          ...(txnData.maskedPAN !== null
            ? [
                {
                  key1: i18n.t('transactions.cardEndingWith'),
                  value1: `${txnData.maskedPAN}`,
                },
              ]
            : []),

          {
            key1: i18n.t('transactions.feesIn'),
            value1: `${FunctionsObj.MoneyFormat(txnData.feeAmount.value)} ${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.currency
            )}`,
          },
          {
            key1: i18n.t('transactions.vatIn'),
            value1: `${FunctionsObj.MoneyFormat(txnData.vatAmount.value)} ${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.currency
            )}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        // actionsList: [Constants.ACTIONS_LIST.SHARE,Constants.ACTIONS_LIST.DISPUTE],
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.BANK_TOPUP: //fixed originalLocalValue
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        vpan: txnData.vpan,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
        ],
        bottomContainer: [
          ...(txnData.maskedPAN !== null
            ? [
                {
                  key1: i18n.t('transactions.cardEndingWith'),
                  value1: `${txnData.maskedPAN}`,
                },
              ]
            : []),
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_REVERSAL:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_ONUS_REFUND:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_VISA_REFUND:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_REFUND_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_REVERSAL_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_CREDIT_BACK: //fixed originalAmount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.REPRESENTEMENT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CHARGE_BACK_REVERSAL:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CHARGE_BACK:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_ATM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PARTIAL_CAPTURE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_FULL_CAPTURE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_POS_AUTH_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_POS_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ATM_AUTH_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ATM_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_ATM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_POS_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_ECOM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_MADA_REFUND:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MADA_PAY_CARD_REFUND_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ATM_REFUND_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PHYSICAL_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_CARD_REPLACEMENT_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_CARD_ANNUAL_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_DIGITAL_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_CARD_CREDIT_BACK:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_CARD_FALSE_CLAIM_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_REFUND:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_REVERSE_CARD_ANNUAL_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MADA_REVERSE_CARD_FALSE_CLAIM_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MADA_REVERSE_CARD_REPLACEMENT_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_VISA_ATM_BALANCE_INQUIRY:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ARB_ATM_BALANCE_INQUIRY:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ATM_MADA_BALANCE_INQUIRY:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ATM_AUTH_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ATM_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_AUTH_REVERSAL_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MADA_AUTH_EXPIRED_REVERSAL_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_REFUND_REVERSAL:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PRINT_PHYSICAL_CARD:
      if (txnData.isValidForDispute) {
        if (txnData.claimId === null || txnData.claimId === undefined) {
          actionList = [
            Constants.ACTIONS_LIST.SHARE,
            Constants.ACTIONS_LIST.DISPUTE,
          ];
        } else {
          actionList = [Constants.ACTIONS_LIST.SHARE];
        }
      } else {
        actionList = [Constants.ACTIONS_LIST.SHARE];
      }
      if (isExpense === true) {
        actionList.push(Constants.ACTIONS_LIST.SPLIT);
      }
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        vpan: txnData.vpan,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: i18n.t('transactions.cardType'),
          //   value1: txnReqType,
          // },
          {
            key1: i18n.t('transactions.amountIn'),
            value1: `${FunctionsObj.MoneyFormat(txnData.amount.value)} (${FunctionsObj.ChangeCurrency(
              txnData.amount.currency
            )})`,
          },
        ],
        bottomContainer: [
          ...(txnData.maskedPAN !== null
            ? [
                {
                  key1: i18n.t('transactions.cardEndingWith'),
                  value1: `${txnData.maskedPAN}`,
                },
              ]
            : []),

          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [...actionList],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.value,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(txnData.amount.currency),
          timeStamp: dateTimeFormat,
        },
        // actionsList: [Constants.ACTIONS_LIST.SHARE,Constants.ACTIONS_LIST.DISPUTE],
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.RANDOM_CIN_EDIYA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FIXED_CIN_EDIYA:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        vpan: txnData.vpan,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1:
              txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
                ? i18n.t('transactions.sender')
                : i18n.t('transactions.receiver'),
            value1: counterpartPartyName,
          },
          {
            key1: i18n.t('transactions.senderMobile'),
            value1: txnData.counterpartMobileNumber,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: i18n.t('transactions.cardType'),
          //   value1: txnReqType,
          // },
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
        ],
        bottomContainer: [
          ...(txnData.maskedPAN !== null
            ? [
                {
                  key1: i18n.t('transactions.cardEndingWith'),
                  value1: `${txnData.maskedPAN}`,
                },
              ]
            : []),

          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        // actionsList: [Constants.ACTIONS_LIST.SHARE,Constants.ACTIONS_LIST.DISPUTE],
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_EDIYA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_EDIYA_REFUND:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.URPAY_EDIYA:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      finalData = {
        id: txnData.transactionReferenceId,
        vpan: txnData.vpan,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: i18n.t('transactions.cardType'),
          //   value1: txnReqType,
          // },
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
        ],
        bottomContainer: [
          ...(txnData.maskedPAN !== null
            ? [
                {
                  key1: i18n.t('transactions.cardEndingWith'),
                  value1: `${txnData.maskedPAN}`,
                },
              ]
            : []),

          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        // actionsList: [Constants.ACTIONS_LIST.SHARE,Constants.ACTIONS_LIST.DISPUTE],
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.EXPENSE_SHARING_MONEY_REQUEST:
      contact =
        optimizedContacts !== undefined
          ? optimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      newName = contact !== undefined ? contact : counterpartPartyName;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');
      receiverSenderValue = newName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: receiverSenderLabel,
          //   value1: receiverSenderValue,
          // },
          // {
          //   key1: i18n.t('transactions.note'),
          //   value1: txnData.transactionDescription || '---',
          // },
          {
            key1: receiverSenderBottomContainerLabel,
            value1: txnData.counterpartMobileNumber,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SAWA_RECHARGE:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel = i18n.t('LocalRecharge.TheLCharg.Label6');
      receiverSenderValue = txnData.targetBenificiaryMobileNumber;
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('sawaRecharge.rechargeStatus'),
            value1: i18n.t(
              `sawaRecharge.rechargeStatusCode.${txnData.rechargeStatus}`
            ),
          },
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: receiverSenderLabel,
            value1: receiverSenderValue || '****',
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${isExpense ? '-' : ''}${FunctionsObj.ChangeCurrency(
              txnData.originalLocalAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.originalLocalAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [Constants.ACTIONS_LIST.SHARE],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MOTOR_INSURNACE_TBL:
      contact =
        optimizedContacts !== undefined
          ? optimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      newName = txnData.counterpartBeneficiaryName;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale('en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t('TransType.Purchase');
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
        ],
        bottomContainer: [
          {
            key1: i18n.t('Takaful.TransactionDet.Label6'),
            value1: newName,
          },
        ],
        actionsList: [Constants.ACTIONS_LIST.SHARE],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: txnData.amount.originalLocalCurrency,
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount: txnData.amount.value + txnData.amount.currency,
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_GIFT_REQUEST:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_GIFT_REQUEST:
      const isCOUT =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT;
      contact =
        optimizedContacts !== undefined
          ? optimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      newName = contact !== undefined ? contact : counterpartPartyName;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      receiverSenderLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.sender')
          : i18n.t('transactions.receiver');

      receiverSenderValue = newName;
      receiverSenderBottomContainerLabel =
        txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
          ? i18n.t('transactions.senderMobile')
          : i18n.t('transactions.receiverMobile');
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('TransType.Gift.Label'),
            value1: txnData.transactionDescription
              ? i18n.t(`${txnData.transactionDescription}`)
              : '__',
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: receiverSenderLabel,
            value1: receiverSenderValue,
          },
          {
            key1: receiverSenderBottomContainerLabel,
            value1: txnData.counterpartMobileNumber,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')} `,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')} `,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
        ],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: FunctionsObj.ChangeCurrency(
            txnData.amount.originalLocalCurrency
          ),
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount: txnData.amount.value,
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.ESIM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.ESIM_TOPUP:
      contact =
        optimizedContacts !== undefined
          ? optimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      dateTimeFormat = txnData.transactionDateAndTime
        .locale('en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t('Esim.AccountOrd.SubTitle');
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')} `,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')} `,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [Constants.ACTIONS_LIST.SHARE],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: txnData.amount.originalLocalCurrency,
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name: name,
            reference: txnData.transactionReferenceId,
            amount: txnData.amount.value + txnData.amount.currency,
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MOTOR_INSURNACE_SMART_NO_EXT_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MOTOR_INSURNACE_COMPREHENSIVE_NO_EXT_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MOTOR_INSURNACE_TBL_NO_EXT_FEES:
      dateTimeFormat = txnData.transactionDateAndTime
        .locale('en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t('TransType.Purchase');
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      finalData = {
        id: txnData.transactionReferenceId,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
        ],
        bottomContainer: [
          {
            key1: `${i18n.t('transactions.amountIn')} `,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')} `,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [Constants.ACTIONS_LIST.SHARE],
        invoiceData: {
          vat: txnData.vatAmount.value,
          total: txnData.amount.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData.amount.originalLocalValue,
          fees: txnData.feeAmount.value,
          txn: txnData.transactionReferenceId,
          currency: txnData.amount.originalLocalCurrency,
          timeStamp: dateTimeFormat,
        },
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            name,
            reference: txnData.transactionReferenceId,
            amount: txnData.amount.value + txnData.amount.currency,
            date: dateTimeFormat,
            type: txnReqType,
          }),
      };
      break;
    default:
      //fixed originalLocalValue
      dateTimeFormat = txnData.transactionDateAndTime
        .locale(i18n.language === 'ar' ? 'ar' : 'en')
        .format(
          `${Util.Constants.DATE_FORMAT_WITH_DOT} ${Util.Constants.TIME_FORMAT}`
        );
      txnReqType = i18n.t(
        `general.transactionRequestType.${txnData.transactionRequestType}`
      );
      txnType = i18n.t(`transactions.${txnData.transactionType}`);
      finalData = {
        id: txnData.transactionReferenceId,
        vpan: txnData.vpan,
        topContainer: [
          {
            key1: i18n.t('transactions.type'),
            value1: txnReqType,
          },
          ...(txnData.cardMerchantName
            ? [
                {
                  key1: i18n.t('transactions.merchantName'),
                  value1: txnData.cardMerchantName,
                },
              ]
            : []),
          {
            key1: i18n.t('transactions.category'),
            value1: txnType,
          },
          {
            key1: i18n.t('transactions.referenceNumber'),
            value1: txnData.transactionReferenceId,
            copyable: true,
          },
          {
            key1: i18n.t('transactions.date'),
            value1: dateTimeFormat,
          },
          // {
          //   key1: i18n.t('transactions.cardType'),
          //   value1: txnReqType,
          // },
          ...([
            Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_HOI,
            Util.Constants.TRANSACTION_REQUEST_TYPES.MOBILY_RECHARGE,
            Util.Constants.TRANSACTION_REQUEST_TYPES.ZAIN_RECHARGE,
          ].includes(txnData.transactionRequestType)
            ? [
                {
                  key1: i18n.t('LocalRecharge.TheLCharg.Label6'),
                  value1: txnData.targetBenificiaryMobileNumber || '****',
                },
              ]
            : []),
          {
            key1: `${i18n.t('transactions.amountIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.amount.originalLocalCurrency
            )}${FunctionsObj.MoneyFormat(txnData.amount.originalLocalValue)}`,
          },
          ...(txnData.billingAccount
            ? [
                {
                  key1: `${i18n.t('transactions.billingAccount')}`,
                  value1: txnData.billingAccount,
                },
              ]
            : []),
          ...(txnData.billerName
            ? [
                {
                  key1: `${i18n.t('transactions.billerName')}`,
                  value1: txnData.billerName,
                },
              ]
            : []),
        ],
        bottomContainer: [
          ...(txnData.maskedPAN !== null
            ? [
                {
                  key1: i18n.t('transactions.cardEndingWith'),
                  value1: `${txnData.maskedPAN}`,
                },
              ]
            : []),

          {
            key1: `${i18n.t('transactions.feesIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.feeAmount.originalLocalCurrency ||
                txnData.feeAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.feeAmount.value)}`,
          },
          {
            key1: `${i18n.t('transactions.vatIn')}`,
            value1: `${FunctionsObj.ChangeCurrency(
              txnData.vatAmount.originalLocalCurrency ||
                txnData.vatAmount.currency
            )}${FunctionsObj.MoneyFormat(txnData.vatAmount.value)}`,
          },
        ],
        actionsList: [
          Constants.ACTIONS_LIST.SHARE,
          ...(isExpense === true ? [Constants.ACTIONS_LIST.SPLIT] : []),
          ...(txnData.showSurvey === true ? [Constants.ACTIONS_LIST.RATE] : []),
        ],
        invoiceData: {
          vat: txnData?.vatAmount?.value,
          total: txnData?.amount?.valueWithVatAndFee,
          type: txnReqType,
          originalValue: txnData?.amount?.originalLocalValue,
          fees: txnData?.feeAmount?.value,
          txn: txnData?.transactionReferenceId,
          currency: txnData?.amount?.originalLocalCurrency,
          timeStamp: dateTimeFormat,
        },
        // actionsList: [Constants.ACTIONS_LIST.SHARE,Constants.ACTIONS_LIST.DISPUTE],
        sharedMessage: (name) =>
          FunctionsObj.ShareTransaction({
            type: txnReqType,
            date: dateTimeFormat,
            name: name,
            reference: txnData.transactionReferenceId,
            amount:
              txnData.amount.value +
              FunctionsObj.ChangeCurrency(txnData.amount.currency),
          }),
      };
  }
  finalData.transactionType = txnData?.transactionRequestType;
  return finalData;
};
