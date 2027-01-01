import type { ReducerTypes } from 'urpay/redux/types';
import i18n from '../../i18next/i18n';
import { Util } from '../index';
import { RootReducer } from '../../../App';
import { searchSavedContacts } from './contactUtils';
import languageUtil from '../languageUtil';
import { getAppStyle } from 'src/Theme/util';

export const GetTransactionListData = (txnData: any, FunctionsObj) => {
  const AppStylesV2 = getAppStyle();
  /*
                                                                                    //first one is the default for non know types
                                                                                    ----Pay Wallet / PAY_MOBILE /SEND_MONEY
                                                                                        counterpartPartyNameAr - title
                                                                                        transactionRequestType - sub-title
                                                                                        LOGO - Text / IMG when available
                                                                                        transactionType: 'credit" amount in black 'debit' in red with minus
                                                                                        transactionDateAndTime: for date and time
                                                                                    ----PAY_STATIC_QR / PAY_DYNAMIC_QR
                                                                                        counterpartPartyNameAr - title
                                                                                        transactionRequestType - sub-title
                                                                                        LOGO - Text / IMG when available
                                                                                        transactionType: 'credit" amount in black 'debit' in red with minus
                                                                                        transactionDateAndTime: for date and time
                                                                                    ----CIN_CARD_VISA / CIN_CARD_MASTER / CIN_CARD_MADA /CIN_APPLEPAY
                                                                                        transactionRequestType - Title (from our translation  + cardSuffix)
                                                                                        "Add Money" - Static value
                                                                                        LOGO - Visa/master/mada/apple LOGO -- from our side
                                                                                        transactionType: 'credit" amount in black 'debit' in red with minus
                                                                                        transactionDateAndTime: for date and time
                                                                                    ----COUT_SARIE
                                                                                        counterpartPartyNameAr - title
                                                                                        transactionRequestType - sub-title
                                                                                        LOGO - TEXT
                                                                                        transactionType: 'credit" amount in black 'debit' in red with minus
                                                                                        transactionDateAndTime: for date and time
                                                                                    ----COUT_BANK_ACCOUNT:
                                                                                        counterpartIBAN - title
                                                                                        transactionRequestType - sub-title
                                                                                        LOGO - STATIC Icon
                                                                                        transactionType: 'credit" amount in black 'debit' in red with minus
                                                                                        transactionDateAndTime: for date and time
                                                                                */
  let showData: {
    id: string,
    title: string,
    subTitle: string,
    logoType: 'text' | 'icon' | 'img',
    icon: { icon: string, bg: string, color: string },
    amount: string,
    currency: string,
    type: string,
    dateTime: string,
  };

  let title, contact;
  let { OptimizedContacts }: ReducerTypes = RootReducer.getState();
  const counterpartPartyName = languageUtil.translate({
    ar: txnData.counterpartPartyNameAr,
    en: txnData.counterpartPartyNameEn,
  });

  switch (txnData.transactionRequestType) {
    case undefined:
      showData = {
        title:
          txnData?.CreditTransactionDetails?.CardAcceptorLocation ||
          'undefined',
        dateTime: txnData?.CreditTransactionDetails?.TransactionDate,
        amount: txnData?.CreditTransactionDetails?.TotalAmount?.Amount,
        currency:
          txnData?.CreditTransactionDetails?.TotalAmount?.Currency?.AlphaCode,
        transactionType:
          txnData?.AdditionalTransactionDetails != null &&
          txnData?.AdditionalTransactionDetails?.CardAcceptorName != null
            ? txnData?.AdditionalTransactionDetails?.CardAcceptorName
            : txnData?.CreditTransactionDetails?.Description,
        ReferenceCode: txnData?.CreditTransactionDetails?.ReferenceCode,
        category: i18n.t(
          `cards.ucardTrans.${txnData?.CreditTransactionDetails?.TransctionCode}`
        ),
        logoType: 'text',
        txnType:
          txnData?.CreditTransactionDetails?.CreditDebit == 'C'
            ? Util.Constants.TRANSACTION_TYPES.CREDIT
            : Util.Constants.TRANSACTION_TYPES.DEBIT,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SOCIAL_EXPENSE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST:
      contact = searchSavedContacts(txnData.counterpartMobileNumber);
      title = contact !== undefined ? contact : counterpartPartyName;
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          icon: txnData.logo
            ? Util.Functions.GetProfileImageURI(txnData.logo)
            : null,
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: txnData.logo ? 'img' : 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
        badgeIconName: 'UrpayBadge',
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PYRL_BANK:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PYRL_SARIE:
      contact =
        OptimizedContacts !== undefined && OptimizedContacts !== null
          ? OptimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      title = `${i18n.t('TransName.Payroll')}`;
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          icon: 'Payroll',
          bg: AppStylesV2.new_color_10,
          size: 0.7,
        },
        logoType: 'icon',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_REFUND:
      title = counterpartPartyName;
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          icon: txnData.logo
            ? Util.Functions.GetProfileImageURI(txnData.logo)
            : null,
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: txnData.logo ? 'img' : 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY: // fixed amount
      title = contact !== undefined ? contact : txnData.counterpartMobileNumber;
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          icon: txnData.logo
            ? Util.Functions.GetProfileImageURI(txnData.logo)
            : null,
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: txnData.logo ? 'img' : 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
        // badgeIconName: 'UrpayBadge',
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR: //fixed amount
      title = counterpartPartyName;
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          icon: txnData.logo
            ? Util.Functions.GetProfileImageURI(txnData.logo)
            : null,
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: txnData.logo ? 'img' : 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY:
      let icon = {};
      if (
        txnData.transactionRequestType ===
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA
      ) {
        icon = {
          icon: 'Visa',
          bg: AppStylesV2.background_light,
          color: AppStylesV2.primary,
        };
      } else if (
        txnData.transactionRequestType ===
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER
      ) {
        icon = {
          icon: 'Mastercard',
          bg: AppStylesV2.background_light,
          color: AppStylesV2.primary,
        };
      } else if (
        txnData.transactionRequestType ===
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA
      ) {
        icon = {
          icon: 'MadaLogoV2',
          bg: AppStylesV2.background_light,
          color: AppStylesV2.primary,
        };
      } else if (
        txnData.transactionRequestType ===
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY
      ) {
        icon = {
          icon: 'Cashback',
          color: AppStylesV2.content_inverted,
          size: 9,
          bg: AppStylesV2.new_color_41,
        };
      } else {
        icon = {
          icon: 'Visa',
          bg: AppStylesV2.content_heading,
          color: AppStylesV2.primary,
        };
      }
      showData = {
        id: txnData.transactionReferenceId,
        title: `${i18n.t('cards.cards')} (${txnData.maskedPAN})`,
        subTitle: `${FunctionsObj.GetTxnType(txnData.transactionRequestType)}`,
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY: //fixed amount
      icon = {
        icon: 'trophy#revamp',
        bg: AppStylesV2.secondary_yellow,
        color: AppStylesV2.content_inverted,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: `${FunctionsObj.GetTxnType(txnData.transactionRequestType)}`,
        subTitle: `${i18n.t('cards.addMoneyFun')}`,
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };

      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_WALLET_TRANSFER:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.GLOBAL_WALLET_TRANSFER:
      //avatal money gram icon
      //first name last name -- tile
      // sub title - delivery method.
      //amount - send currency
      title = i18n.t('transactions.internationalTransfer');
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM_REVERSAL: //fixed Amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM_AUTO_REVERSAL:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_REFUND:
      title = i18n.t('general.refundInternationalTransfer');
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          icon: 'Cashback',
          color: AppStylesV2.content_inverted,
          size: 9,
          bg: AppStylesV2.new_color_41,
        },
        logoType: 'icon',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.DEFAULT_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CLASSIC_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .PLATINUM_PHYSICAL_CARD_ISSUANCE: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .PLATINUM_DIGITAL_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .ALAHLI_PLATINUM_VISA_DIGITAL_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_DIGITAL_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PHYSICAL_CARD_ISSUANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_ARB_ATM_BALANCE_INQUIRY:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_ATM_MADA_BALANCE_INQUIRY:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_CARD_ANNUAL_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_CARD_CREDIT_BACK:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_CARD_FALSE_CLAIM_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_CARD_REPLACEMENT_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PAY_CARD_ATM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_ATM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PAY_CARD_REFUND:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_REFUND_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_REVERSE_CARD_ANNUAL_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_REVERSE_CARD_FALSE_CLAIM_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_REVERSE_CARD_REPLACEMENT_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_VISA_ATM_BALANCE_INQUIRY:
      icon = {
        icon: 'VisaCard',
        bg: AppStylesV2.background_light,
        color: AppStylesV2.primary,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: `${FunctionsObj.GetTxnType(txnData.transactionRequestType)}  (${
          txnData.maskedPAN
        })`,
        subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_REPLACEMENT_FEES: //fixed amount
      icon = {
        icon: 'VisaCard',
        bg: AppStylesV2.background_light,
        color: AppStylesV2.primary,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: `${FunctionsObj.GetTxnType(txnData.transactionRequestType)} (${
          txnData.maskedPAN
        })`,
        subTitle: i18n.t('cards.cardReplacement'),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_LOAD: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_LOADING:
      icon = {
        icon: 'Visa',
        bg: AppStylesV2.background_light,
        color: AppStylesV2.content_paragraph,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: `${i18n.t('cards.cards')} (${txnData.maskedPAN})`,
        subTitle: i18n.t('cards.cardLoading'),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_UNLOAD: //fixed amount
      icon = {
        icon: 'Visa',
        bg: AppStylesV2.background_light,
        color: AppStylesV2.primary,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: `${i18n.t('cards.cards')} (${txnData.maskedPAN})`,
        subTitle: i18n.t('cards.cardUnloading'),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_REVERSAL:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_REFUND_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_REVERSAL_CLEARANCE: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PAY_CARD_POS:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_POS_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PAY_CARD_ECOM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_ECOM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PAY_CARD_REVERSAL:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .SIGNATURE_PAY_CARD_REVERSAL_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_ECOM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_ECOM_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_POS:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_POS_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_REVERSAL:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MADA_PAY_CARD_REVERSAL_CLEARANCE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_POS_REFUND_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ECOM_REFUND_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ECOM_AUTH_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ECOM_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_POS_AUTH_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_POS_MADA:
      const label = FunctionsObj.MccIcons(txnData.MCC);
      let icons;
      if (label === null) {
        icons = {
          logoType: 'text',
          bg: FunctionsObj.GetNameBgColor(txnData.merchantName),
          color: AppStylesV2.content_inverted,
        };
      } else {
        icons = {
          logoType: 'icon',
          icon: label.icon,
          bg: label.bgColor,
          size: 9,
          color: AppStylesV2.content_inverted,
        };
      }

      showData = {
        id: txnData.transactionReferenceId,
        title: txnData.merchantName || txnData.cardMerchantName,
        subTitle: i18n.t('cards.purchases'),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: icons.logoType,
        icon: icons,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_ONUS:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_ONUS_REFUND:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_VISA_REFUND: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PAY_CARD_ATM:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ATM_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ATM_AUTH_MADA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ATM_REFUND_MADA:
      icon = {
        icon: 'ATMIcon',
        bg: FunctionsObj.GetNameBgColor(txnData.transactionType),
        color: AppStylesV2.primary,
        size: 9,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: txnData.merchantName,
        subTitle: i18n.t('general.atmCashWithdrawal'),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.VISA_ATM_BALANCE_INQUIRY: //fixed amount
      icon = {
        icon: 'VisaCard',
        bg: AppStylesV2.background_light,
        color: AppStylesV2.primary,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        subTitle: i18n.t('cards.purchases'),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_VISA: //fixed amount
      icon = {
        icon: 'ATMIcon',
        bg: FunctionsObj.GetNameBgColor(txnData.transactionType),
        color: AppStylesV2.primary,
        size: 9,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: txnData.merchantName,
        subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MARKETPLACE_PAY: //fixed amount
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
          amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            icon: txnData.logo
              ? Util.Functions.GetProfileImageURI(txnData.logo)
              : null,
            bg: FunctionsObj.GetNameBgColor(title),
          },
          logoType: txnData.logo ? 'img' : 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PREORDERING:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
          amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            icon: 'Foodpickup',
            color: AppStylesV2.content_inverted,
            size: 9,
            bg: AppStylesV2.new_color_42,
          },
          logoType: 'icon',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.NGO_FOOD_PICKUP:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
          amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            icon: 'Foodpickup',
            color: AppStylesV2.content_inverted,
            size: 9,
            bg: AppStylesV2.new_color_42,
          },
          logoType: 'icon',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_CASHBACK: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WALLET_CASHBACK:
      (title = i18n.t('transactions.reward')),
        (showData = {
          id: txnData.transactionReferenceId,
          title: i18n.t('transactions.reward'),
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            icon: 'Cashback',
            color: AppStylesV2.content_inverted,
            size: 9,
            bg: AppStylesV2.new_color_41,
          },
          logoType: 'icon',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WALLET_CASHBACK_REFUND: //fixed amount
      (title = i18n.t('transactions.cashbackRefund')),
        (showData = {
          id: txnData.transactionReferenceId,
          title: i18n.t('transactions.cashbackRefund'),
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            icon: 'CashbackRefund',
            size: 10,
            bg: AppStylesV2.new_color_44,
          },
          logoType: 'icon',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_IPS:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_BANK:
      (title =
        Util.Functions.GetTxnType(txnData.transactionRequestType) ||
        `${i18n.t('beneficiaries.iban')} ${txnData?.counterpartIBAN?.substr(
          0,
          4
        )} *** ${txnData?.counterpartIBAN?.substr(-4)}`),
        (showData = {
          id: txnData.transactionReferenceId,
          title: txnData.counterpartBeneficiaryName,
          subTitle: i18n.t(
            'general.transactionRequestType.COUT_BANK_COUT_SARIE'
          ),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.BKF_TRANSFER: //fixed amount
      title = counterpartPartyName;
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SELA: // fixed amount
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: Util.Functions.GetTxnType(txnData.transactionRequestType),
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.REFUND_SARIE: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_REFUND_SARIE:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: Util.Functions.GetTxnType(txnData.transactionRequestType),
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.ARB_ATM_BALANCE_INQUIRY: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.VISA_ATM_BALANCE_INQUIRY:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: Util.Functions.GetTxnType(txnData.transactionRequestType),
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.BANK_TOPUP: //fixed amount
      (title = txnData.remitterName),
        (showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_CASHBACK_REFUND: //fixed amount
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_CREDIT_BACK:
      icon = {
        icon: 'VisaCard',
        bg: AppStylesV2.background_light,
        color: AppStylesV2.primary,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: `${i18n.t('cards.cards')} (${txnData.maskedPAN})`,
        subTitle: `${FunctionsObj.GetTxnType(txnData.transactionRequestType)}`,
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_EDIYA_REFUND:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_EDIYA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.URPAY_EDIYA:
      showData = {
        id: txnData.transactionReferenceId,
        title: i18n.t(
          `general.transactionRequestTitle.${txnData.transactionRequestType}`
        ),
        subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: {
          icon: 'Gift',
          bg: AppStylesV2.secondary_color_11,
          size: 5,
          color: AppStylesV2.content_inverted,
        },
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.RANDOM_CIN_EDIYA:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FIXED_CIN_EDIYA:
      showData = {
        id: txnData.transactionReferenceId,
        title: counterpartPartyName,
        subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: {
          icon: 'Eidiya',
          bg: AppStylesV2.secondary_color_11,
          size: 5,
          color: AppStylesV2.content_inverted,
        },

        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.EXPENSE_SHARING_MONEY_REQUEST:
      contact =
        OptimizedContacts !== undefined && OptimizedContacts !== null
          ? OptimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      title = contact !== undefined ? contact : counterpartPartyName;
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
        badgeIconName: 'UrpayBadge',
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PREORDERING_REVERSAL:
      (title = i18n.t(
        `general.transactionRequestTitle.${txnData.transactionRequestType}`
      )),
        (showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            icon: 'Foodpickup',
            color: AppStylesV2.content_inverted,
            size: 9,
            bg: AppStylesV2.new_color_42,
          },
          logoType: 'icon',
          type: Util.Functions.GetTxnType(txnData.transactionRequestType),
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_SARIE:
      (title = txnData.remitterName),
        (showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SAWA_RECHARGE:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: Util.Functions.GetTxnType(txnData.transactionRequestType),
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.value),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            icon: 'Telecom',
            color: AppStylesV2.content_inverted,
            size: 4,
            bg: AppStylesV2.secondary_yellow,
          },
          logoType: 'icon',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MOTOR_INSURNACE_TBL:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: Util.Functions.GetTxnType(txnData.transactionRequestType),
          subTitle: i18n.t('TransType.Purchase'),
          amount: Util.Functions.MoneyFormat(txnData.amount.value),
          currency: txnData.amount.currency,
          icon: {
            icon: 'CarTakaful',
            size: 4,
            bg: AppStylesV2.new_color_3,
          },
          logoType: 'icon',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_TOPUP:
      contact = searchSavedContacts(txnData.counterpartMobileNumber);
      title = contact !== undefined ? contact : counterpartPartyName;
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          icon: txnData.logo
            ? Util.Functions.GetProfileImageURI(txnData.logo)
            : null,
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: txnData.logo ? 'img' : 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_MONEY_REQUEST:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: i18n.t('transactions.familyMoneyRequest'),
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SADAD_PAYMENT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SADAD_BILL_PAYMENT:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: i18n.t(
            `general.transactionRequestTitle.${txnData.transactionRequestType}`
          ),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SOCIAL_EXPENSES_GIFT:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: i18n.t('transactions.socialExpense'),
          subTitle: i18n.t('transactions.socialExpenseSub'),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
          badgeIconName: 'UrpayBadge',
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_AUTO_TOPUP:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_MISSION_REWARD:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title:
            i18n.language == 'ar'
              ? txnData.counterpartPartyNameAr
              : txnData.counterpartPartyNameEn,
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            icon: txnData.logo
              ? Util.Functions.GetProfileImageURI(txnData.logo)
              : null,
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: txnData.logo ? 'img' : 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: i18n.t('transactions.workerSalaryTransferTitle'),
          subTitle: i18n.t('transactions.workerSalaryTransferSubTitle'),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
          badgeIconName: 'UrpayBadge',
        });
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_GIFT_REQUEST:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_GIFT_REQUEST:
      contact =
        OptimizedContacts !== undefined && OptimizedContacts !== null
          ? OptimizedContacts[txnData.counterpartMobileNumber]
          : undefined;
      title =
        contact !== undefined
          ? contact
          : languageUtil.translate({
              ar:
                txnData.counterpartPartyNameAr == '****'
                  ? txnData.counterpartMobileNumber
                  : txnData.counterpartPartyNameAr,
              en:
                txnData.counterpartPartyNameEn == '****'
                  ? txnData.counterpartMobileNumber
                  : txnData.counterpartPartyNameEn,
            });

      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: FunctionsObj.GetTxnType(txnData.transactionRequestType),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: txnData.logo ? 'img' : 'icon',
        icon: {
          icon: txnData.logo
            ? Util.Functions.GetProfileImageURI(txnData.logo)
            : 'Gift',
          bg: AppStylesV2.secondary_yellow,
          size: 5,
          color: AppStylesV2.content_inverted,
        },
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
        badgeIconName: 'UrpayBadge',
      };
      break;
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
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_CLAIM_CREDIT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PRINT_PHYSICAL_CARD:
      icon = {
        icon: 'MadaLogoV2',
        bg: AppStylesV2.background_light,
        color: AppStylesV2.primary,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: Util.Functions.GetTxnType(txnData.transactionRequestType),
        subTitle: i18n.t(
          `general.transactionSubTitel.${txnData.transactionRequestType}`
        ),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PRINT_PHYSICAL_CARD:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .ALAHLI_PLATINUM_VISA_PRINT_PHYSICAL_CARD:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .PLATINUM_VISA_PRINT_PHYSICAL_CARD:
      icon = {
        icon: 'VisaCard',
        bg: AppStylesV2.background_light,
        color: AppStylesV2.primary,
      };
      showData = {
        id: txnData.transactionReferenceId,
        title: Util.Functions.GetTxnType(txnData.transactionRequestType),
        subTitle: i18n.t(
          `general.transactionSubTitel.${txnData.transactionRequestType}`
        ),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        logoType: 'icon',
        icon: icon,
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.INTERNATIONAL_REWARD_GIFT:
      title = i18n.t('Transactions.RewardGift.Title');
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: i18n.t('Transactions.RewardGift.SubTitle'),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PREMIUM_FEES:
      title = Util.Functions.GetTxnType(txnData.transactionRequestType);
      showData = {
        id: txnData.transactionReferenceId,
        title,
        subTitle: i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`
        ),
        amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          icon: 'PremiumLogo',
          bg: AppStylesV2.background_light,
          color: 'transparent',
        },
        logoType: 'icon',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.ESIM:
      title = Util.Functions.GetTxnType(txnData.transactionRequestType);
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: i18n.t('Esim.AccountOrd.SubTitle'),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };

      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.ESIM_TOPUP:
      title = Util.Functions.GetTxnType(txnData.transactionRequestType);
      showData = {
        id: txnData.transactionReferenceId,
        title: title,
        subTitle: i18n.t('Esim.AccountOrd.SubTitle'),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          bg: FunctionsObj.GetNameBgColor(title),
          color: AppStylesV2.content_inverted,
        },
        logoType: 'text',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };

      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MOTOR_INSURNACE_SMART_NO_EXT_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MOTOR_INSURNACE_COMPREHENSIVE_NO_EXT_FEES:
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MOTOR_INSURNACE_TBL_NO_EXT_FEES:
      title = Util.Functions.GetTxnType(txnData.transactionRequestType);
      showData = {
        id: txnData.transactionReferenceId,
        title,
        subTitle: i18n.t('TransType.Purchase'),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          icon: 'CarTakaful',
          bg: AppStylesV2.background_light,
          color: AppStylesV2.new_color_3,
        },
        logoType: 'icon',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    case Util.Constants.TRANSACTION_REQUEST_TYPES.TRAVEL_INSURANCE:
      title = Util.Functions.GetTxnType(txnData.transactionRequestType);
      showData = {
        id: txnData.transactionReferenceId,
        title,
        subTitle: i18n.t('TransType.Purchase'),
        amount: FunctionsObj.MoneyFormat(txnData.amount.valueWithVatAndFee),
        currency: txnData.amount.valueWithVatAndFeeCurrency,
        icon: {
          icon: 'popularServices_Takaful',
          bg: AppStylesV2.primary,
          color: AppStylesV2.content_inverted,
        },
        logoType: 'icon',
        type: txnData.transactionType,
        dateTime: txnData.timeFormat,
        transactionDateAndTime: txnData.transactionDateAndTime,
      };
      break;
    default:
      (title = Util.Functions.GetTxnType(txnData.transactionRequestType)),
        (showData = {
          id: txnData.transactionReferenceId,
          title: Util.Functions.GetTxnType(txnData.transactionRequestType),
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.valueWithVatAndFee),
          currency: txnData.amount.valueWithVatAndFeeCurrency,
          icon: {
            bg: FunctionsObj.GetNameBgColor(title),
            color: AppStylesV2.content_inverted,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
          transactionDateAndTime: txnData.transactionDateAndTime,
        });
  }
  return showData;
};
