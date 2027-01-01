// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {SendMoneyToInternationalBeneficiaryProcessDetailsForm} from './sendMoneyToInternationalBeneficiaryProcessDetailsForm';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from './sendMoneyToInternationalBeneficiaryProcess';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserConsumerId, getUserWallets} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const SendMoneyToInternationalBeneficiaryProcessH2H = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);

  const userConsumerId = useSelector(getUserConsumerId);
  const userWallets = useSelector(getUserWallets);

  const dispatch = useDispatch();
  const {t} = useTranslation();

  const onConfirm = (values: any) => {
    return new Promise(async (resolve) => {
      try {
        const responseAML =
          await API.API_Calls.MoneyGram.excuteAMLTrnasactionCheck({
            transactionType:
              multiStepContext.values.beneficiaryDetails?.hostToHost
                ?.transactionRequestType,
            sendAmount: Number(multiStepContext.values.amount),
            sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
            senderInfo: {walletNumber: userWallets[0].id},
            receiverInfo: {
              benificaryId:
                multiStepContext.values.beneficiaryDetails?.beneficiaryId,
              relationship:
                multiStepContext.values.beneficiaryDetails?.relationship,
              purposeOfTransaction: values.purposeOfTransfer,
              nickname: multiStepContext.values.beneficiaryDetails?.nickName,
              firstNameMG:
                multiStepContext.values.beneficiaryDetails?.firstName,
              lastNameMG: multiStepContext.values.beneficiaryDetails?.lastName,
              fatherName:
                multiStepContext.values.beneficiaryDetails?.fatherName,
              grandFatherName:
                multiStepContext.values.beneficiaryDetails?.grandFatherName,
              nameInLocalTransfer:
                multiStepContext.values.beneficiaryDetails?.firstName +
                ' ' +
                multiStepContext.values.beneficiaryDetails?.lastName,
              country: multiStepContext.values.beneficiaryDetails?.countryCode,
              currency:
                multiStepContext.values.beneficiaryDetails?.receiverCurrency,
            },
          });
        if (responseAML?.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(responseAML.errorCode), 'danger')
          );
          resolve();
        } else if (responseAML.body.amlTransactionCheckStatus === 'Passed') {
          //set AML security token header
          API.setHeaderData({
            xAmlSecurityToken: responseAML.body.amlSecurityToken,
          });
          const response =
            await API.API_Calls.TahweelAlrajhi.validateH2HTransfer({
              amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
              sourceAmount: {
                currency: Util.Constants.CURRENCIES_LIST.SAR,
                value: Number(
                  multiStepContext.values.fromSAR === true
                    ? multiStepContext.values.amount
                    : multiStepContext.values.convertedAmount
                ),
              },
              targetAmount: {
                currency:
                  multiStepContext.values.beneficiaryDetails?.receiverCurrency,
                value: Number(
                  multiStepContext.values.fromSAR === true
                    ? multiStepContext.values.convertedAmount
                    : multiStepContext.values.amount
                ),
              },
              sendAmountIncludingFees:
                values.includeFees === true ? true : false,
              sourceWalletNumber: userWallets[0].id,
              transactionRequestType:
                multiStepContext.values.beneficiaryDetails?.hostToHost
                  ?.transactionRequestType,
              targetBeneficiaryId:
                multiStepContext.values.beneficiaryDetails?.beneficiaryId,
              purposeOfTransfer: values.purposeOfTransfer,
              targetCountry:
                multiStepContext.values.beneficiaryDetails?.countryCode,
              sourceConsumerId: userConsumerId,
            });
          if (response?.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            resolve();
            return;
          }
          API.setHeaderData({
            moneygramSignature: response.token,
            //clear aml security token
            xAmlSecurityToken: undefined,
          });
          multiStepContext.setFormValues({
            ...values,
            xAmlSecurityToken: responseAML.body.amlSecurityToken,
            amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
            validateResponse: response.body, // TODO check to delete this if no usage
            OTP_Details: {
              purpose: '027',
              params: {
                AMOUNT: parseFloat(
                  response.body?.sourceAmount?.value
                )?.toString(),
              },
            },
            resultData: {
              // sendAmt: response.body?.sendAmt,
              // receivedAmt: response.body?.txnAmt,
              // receivedCurrency: response.body?.txnCurrency,
              sendAmt: response.body?.sourceAmount?.value,
              receivedAmt: response.body?.targetAmount?.value,
              receivedCurrency: response.body?.targetAmount?.currency,
            },
            confirmationData: [
              {
                label: t('beneficiaries.internationalCreation.deliveryOption'),
                value: t(
                  `beneficiaries.${multiStepContext.values.beneficiaryDetails.hostToHost.deliveryOption}`
                ),
              },
              {
                label: 'line',
                value: '',
              },
              ...(multiStepContext.values.beneficiaryDetails.hostToHost
                .deliveryOption === 'BANK_DEPOSIT'
                ? [
                    {
                      label: t('beneficiaries.iban'),
                      value:
                        multiStepContext.values.beneficiaryDetails?.hostToHost
                          ?.accountNumber,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                  ]
                : []),
              ,
              ...(multiStepContext.values.beneficiaryDetails.hostToHost
                .deliveryOption === 'BANK_DEPOSIT'
                ? [
                    {
                      label: t('beneficiaries.bankName'),
                      // TODO check this flow
                      value:
                        multiStepContext.values.beneficiaryDetails?.hostToHost
                          ?.bank?.bankNameEn,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                  ]
                : []),
              ,
              {
                label: t('transactions.receivedAmount'),
                value: Util.Functions.MoneyFormat(
                  response.body.targetAmount.value
                ),
                currency: response.body?.targetAmount.currency,
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('transactions.transferAmount'),
                value: Util.Functions.MoneyFormat(
                  response.body?.sourceAmount.value
                ),
                currency: t('general.sar'),
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('transfer.fee'),
                value: Util.Functions.MoneyFormat(
                  response.body?.fees[0]?.feeAmount?.value
                ),
                currency: t('general.sar'),
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('transfer.vat'),
                value: Util.Functions.MoneyFormat(
                  response.body?.fees[0]?.vatAmount?.value
                ),
                currency: t('general.sar'),
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('transfer.total'),
                keyColor: AppStylesV2.content_heading,
                value: Util.Functions.MoneyFormat(
                  response.body?.totalAmountToCollect
                ),
                bold: true,
                currency: t('general.sar'),
                type: 'amount',
              },
            ],
            transferParameters: {
              mgiTransactionSessionID: response.body.mgiTransactionSessionID,
              amlTransactionCheckId: response.body.amlId,
            },
          });
          multiStepContext.setActiveStep(3);
        } else if (responseAML.body.amlTransactionCheckStatus === 'Blocked') {
          dispatch(SetToast(`${t('beneficiaries.messages.10')}`, 'danger'));
          resolve();
        } else if (responseAML.body.amlTransactionCheckStatus === 'Pending') {
          dispatch(SetToast(`${t('beneficiaries.messages.11')}`, 'warning'));
          resolve();
        } else {
          dispatch(SetToast(`${t('beneficiaries.messages.11')}`, 'warning'));
          resolve();
        }
      } catch (e) {
        if (e.errorCode === 'E430025') {
          multiStepContext.openRemainingBalanceModal();
        } else {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
        resolve();
      }
    });
  };

  return (
    <SendMoneyToInternationalBeneficiaryProcessDetailsForm
      {...getTestId(
        'SendMoneyToInternationalBeneficiaryProcessDetailsForm.7298f277-7f9d-4344-bc62-3cec9269a26e'
      )}
      onSubmit={onConfirm}
      purposeOfTransferList={Util.Constants.H2H_PURPOSE_OF_TRANSFER}
    />
  );
};
