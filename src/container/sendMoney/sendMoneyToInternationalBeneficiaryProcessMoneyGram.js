// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import {SendMoneyToInternationalBeneficiaryProcessDetailsForm} from './sendMoneyToInternationalBeneficiaryProcessDetailsForm';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from './sendMoneyToInternationalBeneficiaryProcess';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserConsumerId,
  getUserOccupation,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const SendMoneyToInternationalBeneficiaryProcessMoneyGram = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);

  const userWallets = useSelector(getUserWallets);
  const occupation = useSelector(getUserOccupation);
  const userConsumerId = useSelector(getUserConsumerId);

  const dispatch = useDispatch();
  const {t} = useTranslation();

  const onConfirm = (values: any) => {
    return new Promise(async (resolve) => {
      try {
        const responseAML =
          await API.API_Calls.MoneyGram.excuteAMLTrnasactionCheck({
            transactionType:
              Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
            sendAmount: parseFloat(multiStepContext.values.amount),
            sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
            senderInfo: {
              walletNumber: userWallets[0].id,
            },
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

              mobileNumber: `${multiStepContext.values.beneficiaryDetails?.receiverPhoneCountryCode}${multiStepContext.values.beneficiaryDetails.mobile}`,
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
            await API.API_Calls.MoneyGram.validateMoneyGramTransfer({
              beneficiaryId:
                multiStepContext.values.beneficiaryDetails?.beneficiaryId,
              sourceWalletNumber: userWallets[0].id,
              sourceConsumerId: userConsumerId,
              deliveryOption:
                multiStepContext.values.beneficiaryDetails?.moneyGram
                  ?.deliveryOption,
              sendAmount: parseFloat(
                multiStepContext.values.fromSAR === true
                  ? multiStepContext.values.amount
                  : multiStepContext.values.convertedAmount
              ),
              sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
              promoCode: values.promoCode,
              transactionRequestType:
                Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
              receiveCountry:
                multiStepContext.values.beneficiaryDetails?.countryCode,
              receiveCurrency:
                multiStepContext.values.beneficiaryDetails?.receiverCurrency,
              receiverFirstName:
                multiStepContext.values.beneficiaryDetails?.firstName,
              receiverLastName:
                multiStepContext.values.beneficiaryDetails?.lastName,
              receiverPhoneCountryCode:
                multiStepContext.values.beneficiaryDetails
                  ?.receiverPhoneCountryCode,
              receiverPhoneNumber:
                multiStepContext.values.beneficiaryDetails?.mobile,
              purposeOfTransaction: values.purposeOfTransfer,
              accountNumber:
                multiStepContext.values.beneficiaryDetails?.moneyGram?.iban,
              receiveAgentID:
                multiStepContext.values.beneficiaryDetails?.moneyGram?.agentId,
              senderOccupation: occupation,
              amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
              receiverRelationship:
                multiStepContext.values.beneficiaryDetails?.relationship,
              sendAmountIncludingFees: values.includeFees === true ? 'Y' : 'N',
              receiverDynamicFields: {
                keyValuePair:
                  multiStepContext.values.beneficiaryDetails?.moneyGram?.dynamicFields?.map(
                    (x) => {
                      if (x.BANKNAME) {
                        const bankName = x.BANKNAME.split('-')[0];
                        return {BANKNAME: bankName};
                      } else {
                        return x;
                      }
                    }
                  ),
              },
            });
          if (response?.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            resolve();
            return;
          }
          API.setHeaderData({
            moneygramSignature: response.body.token,
            //clear aml security token
            xAmlSecurityToken: undefined,
          });
          multiStepContext.setFormValues({
            values,
            xAmlSecurityToken: responseAML.body.amlSecurityToken,
            amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
            validateResponse: {
              txnAmt: response.body.feeInfo.validReceiveAmount
                ? response.body.feeInfo.validReceiveAmount
                : response.body.feeInfo.receiveAmounts.totalReceiveAmount,
              txnCurrency: response.body.feeInfo.validReceiveCurrency
                ? response.body.feeInfo.validReceiveCurrency
                : response.body.feeInfo.receiveAmounts.payoutCurrency,
              vatAmt: response.body.feeInfo.totalVatAmount,
              feeAmt: response.body.feeInfo.sendAmounts.totalSendFees,
              total: response.body.feeInfo.sendAmounts.totalAmountToCollect,
              discount: response.body.feeInfo.sendAmounts.totalDiscountAmount,
              sendAmt: response.body.feeInfo.sendAmounts.sendAmount,
              moneyGramBodyDetails: response.body.executeBody,
              estimatedAmount:
                response.body.feeInfo.estimatedReceiveAmount !== undefined,
            },
            OTP_Details: {
              purpose:
                Util.Constants.OTP_GENERATION_PURPOSE
                  .INTERNATIONAL_BENEFICIARY_TRANSFER,
              params: {
                mgiTransactionSessionID: response.body.mgiTransactionSessionID,
                amlTransactionCheckId: response.body.amlId,
                AMOUNT: parseFloat(
                  response.body.feeInfo.sendAmounts.sendAmount
                ).toString(),
              },
            },
            resultData: {
              sendAmt: response.body.feeInfo.sendAmounts.sendAmount,
              receivedAmt: response.body.feeInfo.validReceiveAmount
                ? response.body.feeInfo.validReceiveAmount
                : response.body.feeInfo.receiveAmounts.totalReceiveAmount,
              receivedCurrency: response.body.feeInfo.validReceiveCurrency
                ? response.body.feeInfo.validReceiveCurrency
                : response.body.feeInfo.receiveAmounts.payoutCurrency,
            },
            executeData: {
              ...response.body,
            },
            confirmationData: [
              {
                label: t('beneficiaries.internationalCreation.deliveryOption'),
                value: Util.Functions.GetDeliveryOptionLabelValue(
                  multiStepContext.values.beneficiaryDetails?.countryCode,
                  multiStepContext.values.beneficiaryDetails.moneyGram
                    .deliveryOption,
                  'MoneyGram'
                ),
              },
              {
                label: 'line',
                value: '',
              },
              ...(multiStepContext.values.beneficiaryDetails.moneyGram
                .deliveryOption === 'BANK_DEPOSIT'
                ? [
                    {
                      label: t('beneficiaries.iban'),
                      value:
                        multiStepContext.values.beneficiaryDetails?.moneyGram
                          ?.iban,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                  ]
                : []),

              {
                label: t('transactions.receivedAmount'),
                value: Util.Functions.MoneyFormat(
                  response.body.feeInfo.validReceiveAmount
                    ? response.body.feeInfo.validReceiveAmount
                    : response.body.feeInfo.receiveAmounts.totalReceiveAmount
                ),
                currency: response.body.feeInfo.validReceiveCurrency
                  ? response.body.feeInfo.validReceiveCurrency
                  : response.body.feeInfo.receiveAmounts.payoutCurrency,
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('transactions.transferAmount'),
                value: Util.Functions.MoneyFormat(
                  response.body.feeInfo.sendAmounts.sendAmount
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
                  response.body.feeInfo.sendAmounts.totalSendFees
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
                  response.body.feeInfo.totalVatAmount
                ),
                currency: t('general.sar'),
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              ...(response.body.feeInfo.sendAmounts.totalDiscountAmount > 0
                ? [
                    {
                      label: t('beneficiaries.discount'),
                      type: 'amount',
                      value: Util.Functions.MoneyFormat(
                        response.body.feeInfo.sendAmounts.totalDiscountAmount
                      ),
                    },
                  ]
                : []),
              {
                label: t('transfer.total'),
                keyColor: AppStylesV2.content_heading,
                value: Util.Functions.MoneyFormat(
                  response.body.feeInfo.sendAmounts.totalAmountToCollect
                ),
                bold: true,
                currency: t('general.sar'),
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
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
        'SendMoneyToInternationalBeneficiaryProcessDetailsForm.c34e724f-964c-4b5a-9410-4a3e34f9e754'
      )}
      onSubmit={onConfirm}
      purposeOfTransferList={Util.Constants.MONEY_GRAM_PURPOSE_OF_TRANSFER}
    />
  );
};
