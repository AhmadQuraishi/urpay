import {Util} from 'src/util';
import moment from 'moment/moment';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {
  getUserConsumerFirstName,
  getUserConsumerName,
} from 'src/redux/redux.selectors';
import {useMemo} from 'react';
import languageUtil from 'src/util/languageUtil';
import {getAndSplitBankName} from 'src/container/transfer/utils';
import {
  maskIbanForSharing,
} from './shareTextUtils';

moment.locale(languageUtil.getLang());

export const useShareTextHelper = (transactionDetails) => {
  const {t} = useTranslation();

  const firstNameConsumer = useSelector(getUserConsumerFirstName);
  const userConsumerName = useSelector(getUserConsumerName);

  let monthOf = '';
  if (transactionDetails?.salaryDates) {
    switch (transactionDetails?.salaryType) {
      case Util.Constants.MUSANED_SALARY_TYPES.ADVANCED:
        monthOf = [
          transactionDetails?.salaryDates[0],
          transactionDetails?.salaryDates[
            transactionDetails?.salaryDates?.length - 1
          ],
        ]
          .map((v) => moment(v, 'YYYY-MM').format('MMM, YYYY'))
          .join(' / ');
        break;
      // case Util.Constants.MUSANED_SALARY_TYPES.OTHERS:
      // case Util.Constants.MUSANED_SALARY_TYPES.DEDUCTED:
      // case Util.Constants.MUSANED_SALARY_TYPES.FULL:
      //   monthOf = moment(transactionDetails?.salaryDates[0], 'YYYY-MM').format(
      //     'MMM, YYYY'
      //   );
      //   break;
    }
  }

  const isMusaned =
    transactionDetails?.transactionRequestTypeValue ===
    Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER;
  const dateTimeFixed = useMemo(() => {
    const dateStr = transactionDetails?.transactionDateAndTime;

    if (moment(dateStr)?.isValid()) {
      return isMusaned
        ? moment(dateStr).format('MMM DD YYYY  HH:mm A')
        : moment(dateStr).format('D MMM, YYYY');
    }

    const differentFormat = moment(dateStr, 'MMM DD YYYY  HH:mm A');
    if (differentFormat.isValid()) {
      return differentFormat.format('D MMM, YYYY');
    }

    return '';
  }, [transactionDetails?.transactionDateAndTime]);

  const messageMapWU = {
    WILL_CALL: 'InTransfer.WUShareText.Des1',
    BANK_DEPOSIT: 'IntTransfer.NewShare.Message3',
    DIRECT_TO_ACCT: 'IntTransfer.NewShare.Message1',
  };
  const messageMapH2H = {
    BANK_DEPOSIT: 'IntTransfer.NewShare.Message3',
    WILL_CALL: 'IntTransfer.NewShare.Message2',
    DIRECT_TO_ACCT: 'IntTransfer.NewShare.Message1',
  };
  const messageMapTF = {
    BANK_DEPOSIT: 'IntTransfer.NewShare.Message3',
    WILL_CALL: 'IntTransfer.NewShare.Message2',
    DIRECT_TO_ACCT: 'IntTransfer.NewShare.Message1',
  };
  const messageMapMG = {
    BANK_DEPOSIT: 'IntTransfer.NewShare.Message5',
    WILL_CALL: 'IntTransfer.NewShare.Message6',
    DIRECT_TO_ACCT: 'IntTransfer.NewShare.Message4',
  };

  switch (transactionDetails.transactionRequestTypeValue) {
    case Util.Constants.TRANSFER_OPTIONS.H2H:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_WALLET_TRANSFER:
      return t(messageMapH2H[transactionDetails.deliveryOption], {
        name: languageUtil.translate(firstNameConsumer),
        service: transactionDetails?.service,
        deliveryOption: t(
          `beneficiaries.${transactionDetails?.deliveryOption}`
        ),
        reference: transactionDetails?.referenceNumber,
        sender: languageUtil.translate(userConsumerName),
        amount:
          transactionDetails?.receivedAmount +
          ' ' +
          transactionDetails?.receivedCurrency,
        date: dateTimeFixed,
        bankName: transactionDetails?.bankName,
        payoutLocation:
          transactionDetails?.bankName +
          ' ' +
          t('IntTransfer.H2HPayout.Label1'),
        beneficiaryName: transactionDetails?.receiver,
        status: transactionDetails?.status,
        WALLET_NAME: transactionDetails?.walletName,
      });
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
      return t(messageMapMG[transactionDetails.deliveryOption], {
        name: languageUtil.translate(firstNameConsumer),
        service: transactionDetails?.service,
        deliveryOption: Util.Functions.GetDeliveryOptionLabelValue(
          transactionDetails?.receivedCountryISO,
          transactionDetails?.deliveryOption,
          'MoneyGram'
        ),
        reference: transactionDetails?.referenceNumber,
        sender: languageUtil.translate(userConsumerName),
        amount:
          Util.Functions.MoneyFormat(transactionDetails?.receivedAmount) +
          ' ' +
          transactionDetails?.receivedCurrency,
        date: dateTimeFixed,
        status: transactionDetails?.status,
        message: transactionDetails?.message,
        payoutLocation: transactionDetails.payoutLocation,
        beneficiaryName: transactionDetails?.receiver,
        WALLET_NAME: transactionDetails.walletName,
        bankName: transactionDetails?.bankName?.includes('-')
          ? getAndSplitBankName(transactionDetails?.bankName)
          : transactionDetails?.bankName,
      });
    case Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER:
      return t(messageMapTF[transactionDetails.deliveryOption], {
        name: languageUtil.translate(firstNameConsumer),
        service: transactionDetails?.service,
        deliveryOption: t(
          `beneficiaries.${transactionDetails?.deliveryOption}`
        ),
        reference: transactionDetails?.referenceNumber,
        sender: languageUtil.translate(userConsumerName),
        amount:
          Util.Functions.MoneyFormat(transactionDetails?.receivedAmount) +
          ' ' +
          transactionDetails?.receivedCurrency,
        date: dateTimeFixed,
        status: transactionDetails?.status,
        beneficiaryName: transactionDetails?.receiver,
        bankName: transactionDetails?.bankName,
        payoutLocation: t('InTransfer.ToTransFast.Label2'),
        WALLET_NAME: transactionDetails?.walletName,
      });
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER:
    case Util.Constants.TRANSFER_OPTIONS.WU:
      return t(messageMapWU[transactionDetails.deliveryOption], {
        CUST_FIRST_NAME: languageUtil.translate(firstNameConsumer),
        DELEIVERY_OPTION: t(
          `beneficiaries.${transactionDetails?.deliveryOption}`
        ),
        WU_TRN_REFERENCE_NUM: transactionDetails?.referenceNumber,
        RECEIVER_NAME: transactionDetails?.receiver,
        SENDER_FULL_NAME: languageUtil.translate(userConsumerName),
        WU_TRN_AMOUNT:
          Util.Functions.MoneyFormat(transactionDetails?.receivedAmount) +
          ' ' +
          transactionDetails?.receivedCurrency,
        WU_TRN_DATETIME: dateTimeFixed,
        TRANSFER_STATUS: transactionDetails.status,
        name: languageUtil.translate(firstNameConsumer),
        service: transactionDetails?.service,
        deliveryOption: t(
          `beneficiaries.${transactionDetails?.deliveryOption}`
        ),
        reference: transactionDetails?.referenceNumber,
        beneficiaryName: transactionDetails?.receiver,
        sender: languageUtil.translate(userConsumerName),
        amount:
          Util.Functions.MoneyFormat(transactionDetails?.receivedAmount) +
          ' ' +
          transactionDetails?.receivedCurrency,
        date: dateTimeFixed,
        status: transactionDetails.status,
        bankName: transactionDetails?.bankName,
        payoutLocation: t('InTransfer.ToTransFast.Label2'),
        WALLET_NAME: transactionDetails?.walletName,
      });
    case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_ACCOUNT_DEPOSIT:
    case Util.Constants.TRANSFER_OPTIONS.RIA:
      return t('InTransfer.RiaShareText.Des2', {
        SENDER_FULL_NAME: languageUtil.translate(userConsumerName),
        CUST_FIRST_NAME: languageUtil.translate(firstNameConsumer),
        PROVIDER_NAME: transactionDetails?.service,
        DELEIVERY_OPTION: t(
          `beneficiaries.${transactionDetails?.deliveryOption}`
        ),
        RIA_TRN_REFERENCE_NUM: transactionDetails?.referenceNumber,
        RECEIVER_NAME: transactionDetails?.receiver,
        RIA_TRN_AMOUNT:
          Util.Functions.MoneyFormat(transactionDetails?.receivedAmount) +
          ' ' +
          transactionDetails?.receivedCurrency,
        ISO_CURRENCY_3_DIGITS: transactionDetails?.receivedCurrency,
        RIA_TRN_DATETIME: dateTimeFixed,
        TRANSFER_STATUS: transactionDetails?.status,
      });
    case Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER:
      if (transactionDetails.isNonUrPay) {
        return t('SalarySent.ShareMess7', {
          CUST_FIRST_NAME: languageUtil.translate(firstNameConsumer),
          AMOUNT: Util.Functions.MoneyFormat(transactionDetails.sendAmount, 0),
          // MONTH: monthOf,
          SENDER_NAME: languageUtil.translate(userConsumerName),
          SENDER_FULL_NAME: languageUtil.translate(userConsumerName),
          RECEIVER_FULL_NAME: transactionDetails.receiver,
          DATETIME: dateTimeFixed,
        });
      } else if (
        transactionDetails?.salaryType ===
        Util.Constants.MUSANED_SALARY_TYPES.FULL
      ) {
        return t('SalarySent.ShareMess1', {
          CUST_FIRST_NAME: languageUtil.translate(firstNameConsumer),
          TRANSACTION_REF_NO: transactionDetails.referenceNumber,
          AMOUNT: Util.Functions.MoneyFormat(transactionDetails.sendAmount, 0),
          SALARY_TYPE:
            Util.Constants.MUSANED_SALARY_TYPES_TRANSLATIONS[
              transactionDetails.salaryType
            ],
          // MONTH: monthOf,
          SENDER_NAME: languageUtil.translate(userConsumerName),
          SENDER_FULL_NAME: languageUtil.translate(userConsumerName),
          RECEIVER_FULL_NAME: transactionDetails.receiver,
          DATETIME: dateTimeFixed,
        });
      } else if (
        transactionDetails?.salaryType ===
        Util.Constants.MUSANED_SALARY_TYPES.ADVANCED
      ) {
        return t('SalarySent.ShareMess2', {
          CUST_FIRST_NAME: languageUtil.translate(firstNameConsumer),
          TRANSACTION_REF_NO: transactionDetails.referenceNumber,
          AMOUNT: Util.Functions.MoneyFormat(transactionDetails.sendAmount, 0),
          SALARY_TYPE:
            Util.Constants.MUSANED_SALARY_TYPES_TRANSLATIONS[
              transactionDetails.salaryType
            ],
          MONTHFROMTO: monthOf,
          SENDER_NAME: languageUtil.translate(userConsumerName),
          SENDER_FULL_NAME: languageUtil.translate(userConsumerName),
          RECEIVER_FULL_NAME: transactionDetails.receiver,
          DATETIME: dateTimeFixed,
        });
      } else if (
        transactionDetails?.salaryType ===
        Util.Constants.MUSANED_SALARY_TYPES.DEDUCTED
      ) {
        return t(
          transactionDetails.description
            ? 'SalarySent.ShareMess3'
            : 'SalarySent.ShareMess5',
          {
            CUST_FIRST_NAME: languageUtil.translate(firstNameConsumer),
            TRANSACTION_REF_NO: transactionDetails.referenceNumber,
            AMOUNT:
              Util.Functions.MoneyFormat(transactionDetails.sendAmount, 0) +
              ' ' +
              Util.Functions.ChangeCurrency('SAR'),
            SALARY_TYPE:
              Util.Constants.MUSANED_SALARY_TYPES_TRANSLATIONS[
                transactionDetails.salaryType
              ],
            // MONTH: monthOf,
            SENDER_NAME: languageUtil.translate(userConsumerName),
            SENDER_FULL_NAME: languageUtil.translate(userConsumerName),
            RECEIVER_FULL_NAME: transactionDetails.receiver,
            DATETIME: dateTimeFixed,
            REASON: transactionDetails?.justification,
            DESCRIPTION: transactionDetails?.description,
          }
        );
      } else {
        return t(
          transactionDetails.description
            ? 'SalarySent.ShareMess4'
            : 'SalarySent.ShareMess6',
          {
            CUST_FIRST_NAME: languageUtil.translate(firstNameConsumer),
            TRANSACTION_REF_NO: transactionDetails.referenceNumber,
            AMOUNT:
              Util.Functions.MoneyFormat(transactionDetails.sendAmount, 0) +
              ' ' +
              Util.Functions.ChangeCurrency('SAR'),
            SALARY_TYPE:
              Util.Constants.MUSANED_SALARY_TYPES_TRANSLATIONS[
                transactionDetails.salaryType
              ],
            // MONTH: monthOf,
            SENDER_NAME: languageUtil.translate(userConsumerName),
            SENDER_FULL_NAME: languageUtil.translate(userConsumerName),
            RECEIVER_FULL_NAME: transactionDetails.receiver,
            DATETIME: dateTimeFixed,
            REASON: transactionDetails?.justification,
            PURPOSE: transactionDetails?.justification,
            DESCRIPTION: transactionDetails?.description,
          }
        );
      }
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_IPS:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_BANK:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_BANK:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_SARIE:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.BANK_TOPUP:
      return t('Local.ShareText.Message', {
        name: languageUtil.translate(userConsumerName),
        type: t(
          `general.transactionRequestType.${transactionDetails.transactionRequestTypeValue}`
        ),
        amount:
          Util.Functions.MoneyFormat(transactionDetails?.sendAmount) +
          ' ' +
          transactionDetails?.receivedCurrency,
        beneficiaryName: transactionDetails?.receiver,
        ibanNumber: maskIbanForSharing(transactionDetails?.ibanNumber),
        date: dateTimeFixed,
        reference: transactionDetails?.urpayReference || transactionDetails?.referenceNumber,
      });
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
      return t('general.messages.35', {
        name: languageUtil.translate(userConsumerName),
        type: t('general.transactionRequestType.PAY_WALLET'),
        amount:
          Util.Functions.MoneyFormat(transactionDetails?.sendAmount) +
          ' ' +
          transactionDetails?.receivedCurrency,
        date: dateTimeFixed,
        reference: transactionDetails?.referenceNumber,
        message: '',
      });
  }
};
