import moment from 'moment/moment';
import {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {getUserConsumerName} from 'src/redux/redux.selectors';
import {Util} from 'src/util';
import languageUtil from 'src/util/languageUtil';
import {getAndSplitBankName} from 'src/container/transfer/utils';

export const useImageFieldList = (transactionDetails, transferType) => {
  const {t} = useTranslation();
  const userConsumerName = useSelector(getUserConsumerName);

  const topSectionLabel = useMemo(() => {
    switch (transferType) {
      case 'INTERNATIONAL':
        if (
          transactionDetails?.MTO === 'Moneygram' ||
          transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
        ) {
          return t('InTransfer.ToTrans.Label1', {
            value: t('IntTransfer.TransferDet.Header1'),
          });
        } else if (
          transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.TRANSFAST
        ) {
          return t('InTransfer.ToTransFast.Label1');
        } else if (
          transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.WU
        ) {
          return t('InTransfer.ToWU.Label1');
        } else if (
          transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.RIA
        ) {
          return t('InTransfer.RiaMShare.Hint');
        } else if (
          transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.H2H
        ) {
          return t('IntTransfer.TransferDet.Header2');
        } else if (
          transactionDetails?.MTO ===
          Util.Constants.TRANSFER_OPTIONS.GLOBAL_WALLET
        ) {
          return t('IntTransfer.ShareTrans.Label');
        }
      case Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER:
        return ''; /*  transactionDetails.salaryDates?.length > 1
          ? t('Musaned.SalaryMon1.Label1')
          : t('Musaned.SalaryMon.Label'); */
      case 'LOCAL':
        return t('LocalTrans.TransDetail.Label3');
      case 'W2W':
        return t('W2W.SharePDF.Label1');
    }
  }, [t, transferType, transactionDetails]);

  const dateTimeFixed = useMemo(() => {
    return moment(transactionDetails?.transactionDateAndTime)?.isValid()
      ? moment(transactionDetails?.transactionDateAndTime)?.format(
          'D MMM, YYYY - hh:mm A'
        )
      : moment(
            transactionDetails?.transactionDateAndTime,
            'MMM DD YYYY  hh:mm A'
          )?.isValid()
        ? moment(
            transactionDetails?.transactionDateAndTime,
            'MMM DD YYYY  hh:mm A'
          )?.format('D MMM, YYYY - hh:mm A')
        : '';
  }, [transactionDetails?.transactionDateAndTime]);

  const list = useMemo(() => {
    switch (transferType) {
      case 'INTERNATIONAL':
        return [
          {
            label: 'IntTransfer.ShareTrans.Label6',
            value: languageUtil.translate(userConsumerName),
          },
          {
            label: 'IntTransfer.ShareTrans.Label1',
            value: transactionDetails?.receiver,
          },
          {
            label: 'IntTransfer.ShareTrans.Label2',
            value: transactionDetails?.service,
          },
          {
            label: 'IntTransfer.ShareTrans.Label3',
            value:
              transactionDetails?.transferOption ===
              Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
                ? Util.Functions.GetDeliveryOptionLabelValue(
                    transactionDetails?.receivedCountryISO,
                    transactionDetails?.deliveryOption,
                    'MoneyGram'
                  )
                : t(`beneficiaries.${transactionDetails?.deliveryOption}`),
          },
          ...(transactionDetails.deliveryOption ===
            Util.Constants.MTO_DELIVERY_OPTIONS.BANK_DEPOSIT &&
          transactionDetails.bankName
            ? [
                {
                  label: 'IntTransfer.ShareTrans.Label8',
                  value: transactionDetails?.bankName?.includes('-')
                    ? getAndSplitBankName(transactionDetails?.bankName)
                    : transactionDetails?.bankName,
                },
              ]
            : []),
          ...(transactionDetails.deliveryOption ===
            Util.Constants.MTO_DELIVERY_OPTIONS.MOBILE_WALLET &&
          transactionDetails.bankName &&
          transactionDetails.walletName
            ? [
                {
                  label: 'IntTransfer.Confirmation.Label9',
                  value: transactionDetails.walletName,
                },
              ]
            : []),
          {
            label: 'IntTransfer.ShareTrans.Label4',
            value: dateTimeFixed,
          },
          {
            label: 'IntTransfer.ShareTrans.Label5',
            value:
              Util.Functions.MoneyFormat(transactionDetails?.receivedAmount) +
              ' ' +
              transactionDetails?.receivedCurrency,
          },
          transactionDetails?.deliveryOption ===
            Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP && {
            label: 'IntTransfer.ShareTrans.Label7',
            value:
              transactionDetails?.MTO === 'Moneygram' ||
              transactionDetails?.MTO ===
                Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
                ? t('InTransfer.ToTrans2.Label1')
                : transactionDetails?.MTO ===
                    Util.Constants.TRANSFER_OPTIONS.TRANSFAST
                  ? t('InTransfer.ToTransFast.Label2')
                  : transactionDetails?.MTO ===
                      Util.Constants.TRANSFER_OPTIONS.WU
                    ? t('InTransfer.ToTransFast.Label10')
                    : transactionDetails?.MTO ===
                        Util.Constants.TRANSFER_OPTIONS.RIA
                      ? t('InTransfer.AnyRiaPayOutL.Label')
                      : getAndSplitBankName(transactionDetails?.bankName) +
                        ' ' +
                        t('IntTransfer.H2HPayout.Label1'),
                      },        ].filter((v) => !!v);
      case Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER:
        return [
          {
            // Receiver name
            label: 'Musaned.SalaryMon.Label1',
            value: transactionDetails.receiver,
          },
          {
            // Sender name
            label: 'Musaned.SalaryMon.Label2',
            value: transactionDetails.sender,
          },
          {
            // Salary type
            label: 'Musaned.SalaryMon.Label3',
            value:
              Util.Constants.MUSANED_SALARY_TYPES_TRANSLATIONS_KEYS[
                transactionDetails?.salaryType
              ],
          },
          // Justification
          [
            Util.Constants.MUSANED_SALARY_TYPES.DEDUCTED,
            Util.Constants.MUSANED_SALARY_TYPES.OTHERS,
          ].includes(transactionDetails.salaryType) &&
            transactionDetails?.justification && {
              label: 
                transactionDetails.salaryType ===
                  Util.Constants.MUSANED_SALARY_TYPES.DEDUCTED
                  ? 'Musaned.SalaryMon2.Label1'
                  : 'Musaned.SalaryMon3.Label1'
              ,
              value:
                [
                  ...Util.Constants.MUSANED_DEDUCTION_REASON_ONE_TIME,
                  ...Util.Constants.MUSANED_DEDUCTION_REASON_SCHEDULED,
                  ...Util.Constants.MUSANED_OTHER_REASON,
                ].find(
                  (item) =>
                    item?.value?.trim()?.toLowerCase() ===
                    transactionDetails?.justification?.trim()?.toLowerCase()
                )?.labelKey || transactionDetails?.justification,
            },
          transactionDetails?.description && {
            label: 'Musaned.Deduction.Label7',
            value: transactionDetails?.description,
          },
          {
            // Reference number
            label: 'Musaned.SalaryMon.Label4',
            value: transactionDetails.urpayReference,
          },
          {
            // Transaction date
            label: 'IntTransfer.ShareTrans.Label4',
            value: dateTimeFixed,
          },
          {
            // Total Amount
            label: 'Musaned.SalaryMon.Label6',
            value:
              Util.Functions.MoneyFormat(transactionDetails.sendAmount, 2) +
              ' ' +
              t('general.sar'),
          },
        ].filter((v) => !!v);
      case 'LOCAL': {
        const amountValue =
          Util.Functions.MoneyFormat(transactionDetails?.sendAmount) +
          ' ' +
          transactionDetails?.receivedCurrency;
        if (transactionDetails?.isIncoming) {
          return [
            {
              label: 'LocalTrans.TransDetail.Label1',
              value: transactionDetails?.receiver,
            },
            {label: 'W2W.SharePDF.Label5', value: amountValue},
            {label: 'LocalTrans.TransDetail.Label7', value: dateTimeFixed},
          ];
        }
        return [
          {
            label:'LocalTrans.TransDetail.Label4',
            value: transactionDetails?.receiver,
          },
          {label: 'W2W.SharePDF.Label5', value: amountValue},
          {
            label: 'LocalTrans.TransDetail.Label5',
            value: transactionDetails?.ibanNumber,
          },
          {label: 'LocalTrans.TransDetail.Label7', value: dateTimeFixed},
        ].filter((v) => !!v?.value);
      }
      case 'W2W':
        return [
          {
            label: 'W2W.SharePDF.Label2',
            value: transactionDetails?.receiver,
          },
          {
            label: 'W2W.SharePDF.Label3',
          value: t('general.transactionRequestType.PAY_WALLET'),
          },
          {label: 'W2W.SharePDF.Label4', value: dateTimeFixed},
          {
            label: 'W2W.SharePDF.Label5',
            value:
              Util.Functions.MoneyFormat(transactionDetails?.sendAmount) +
              ' ' +
              transactionDetails?.receivedCurrency,
          },
        ];
    }
  }, [transferType, t, userConsumerName, transactionDetails, dateTimeFixed]);

  const title = useMemo(() => {
    switch (transferType) {
      case 'INTERNATIONAL':
        return t('IntTransfer.ShareTrans.Title');
      case Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER:
        return t('Musaned.SalaryMon.Title');
      case 'LOCAL':
        return t('TransferSuccess.Title');
      case 'W2W':
        return t('W2W.SharePDF.Title');
    }
  }, [t, transferType]);

  const logo = useMemo(() => {
    switch (transferType) {
      case 'INTERNATIONAL':
        if (
          transactionDetails?.MTO === 'Moneygram' ||
          transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
        ) {
          return 'MoneyGram';
        } else if (
          transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.TRANSFAST
        ) {
          return 'transfast';
        } else if (
          transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.WU
        ) {
          return 'WU';
        } else if (
          transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.RIA
        ) {
          return 'ria';
        } else if (
          transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.H2H
        ) {
          return 'H2H';
        } else if (
          transactionDetails?.MTO ===
          Util.Constants.TRANSFER_OPTIONS.GLOBAL_WALLET
        ) {
          return undefined;
        }

      case Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER:
      case 'LOCAL':
      case 'W2W':
        return 'ThumbsUp';

      default:
        return undefined;
    }
  }, [transferType, transactionDetails]);

  const topSectionValue = useMemo(() => {
    let monthOf = '';
    /*if (transactionDetails?.salaryDates) {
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
        case Util.Constants.MUSANED_SALARY_TYPES.DEDUCTED:
        case Util.Constants.MUSANED_SALARY_TYPES.OTHERS:
        case Util.Constants.MUSANED_SALARY_TYPES.FULL:
          monthOf = moment(
            transactionDetails?.salaryDates[0],
            'YYYY-MM'
          ).format('MMM, YYYY');
          break;
      }
    }*/

    switch (transferType) {
      case 'INTERNATIONAL':
        return transactionDetails?.referenceNumber;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER:
        return monthOf;
      case 'LOCAL':
      case 'W2W':
        return transactionDetails?.urpayReference;
    }
  }, [transferType, transactionDetails]);

  return {topSectionLabel, list, title, logo, topSectionValue};
};
