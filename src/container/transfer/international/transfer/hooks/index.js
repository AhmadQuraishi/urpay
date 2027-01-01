import React, {useCallback, useEffect, useState} from 'react';
import {MultiStepFlowContext} from 'src/components';
import API from 'src/api';
import {Util} from 'src/util';
import {useDispatch, useSelector} from 'react-redux';
import {
  getUserConsumerId,
  getUserOccupation,
  getUserWallets,
} from 'src/redux/redux.selectors';
import {SetToast} from 'src/redux/redux.actions';
import _, {isEmpty} from 'lodash';
import {ModalRoutes, PrivateRoutes as PRV_Routes} from 'src/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import languageUtil from 'src/util/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {AppStylesV2} from 'src/AppV2.style';
import {useTranslation} from 'react-i18next';
import {
  useCheckOnScreen,
  isUSACashPickupWU,
} from 'src/container/transfer/international/transfer/utils';
import {isReferralCode} from 'src/container/transfer/international/utils';

export const useRiaValidateHook = () => {
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const userWallets = useSelector(getUserWallets);
  const consumerId = useSelector(getUserConsumerId);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const {t: EnglishT} = useTranslation(undefined, {lng: 'en'});

  const validateTransfer = useCallback(
    async (purposeOfTransfer, answers, context) => {
      const contextFill = context ? context : multiStepContext.values;
      // Set sanction token header before AML check
      API.setHeaderData({
        'X-Sanction-Token': contextFill.beneficiaryDetails?.sanctionToken,
      });

      const responseAML =
        await API.API_Calls.MoneyGram.excuteAMLTrnasactionCheck({
          transactionType: Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH,
          sendAmount: parseFloat(contextFill.sarAmountIncludeFees),
          sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
          senderInfo: {
            walletNumber: userWallets?.[0].id,
          },
          receiverInfo: {
            benificaryId: contextFill.beneficiaryDetails?.beneficiaryId,
            relationship: contextFill.beneficiaryDetails?.relationship,
            purposeOfTransaction: purposeOfTransfer,
            nickname: contextFill.beneficiaryDetails?.nickName,
            fatherName: contextFill.beneficiaryDetails?.fatherName,
            grandFatherName: contextFill.beneficiaryDetails?.grandFatherName,
            nameInLocalTransfer:
              contextFill.beneficiaryDetails?.firstName +
              ' ' +
              contextFill.beneficiaryDetails?.lastName,
            country: contextFill.beneficiaryDetails?.countryCode,
            currency: contextFill.beneficiaryDetails?.receiverCurrency,
          },
        });

      // Clear sanction token header after AML check
      API.setHeaderData({
        'X-Sanction-Token': undefined,
      });

      if (responseAML?.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(responseAML.errorCode), 'danger')
        );
      } else if (responseAML.body.amlTransactionCheckStatus === 'Passed') {
        //set AML security token header
        API.setHeaderData({
          xAmlSecurityToken: responseAML.body.amlSecurityToken,
        });

        const includeFeesEnabled = contextFill.fromSAR
          ? !contextFill.includeFees
          : contextFill.includeFees;

        const response = await API.API_Calls.Ria.validateRiaTransfer({
          sourceConsumerId: consumerId,
          sourceWalletNumber: userWallets?.[0].id,
          deliveryOption: contextFill.beneficiaryDetails?.deliveryOption,
          targetAmount: {
            value: parseFloat(contextFill.foreignAmount),
            currency: contextFill.beneficiaryDetails?.receiverCurrency,
          },
          sourceAmount: {
            value: parseFloat(contextFill.sarAmountIncludeFees),
            currency: 'SAR',
          },
          sendAmountIncludingFees: includeFeesEnabled,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH,
          purposeOfTransfer: purposeOfTransfer,
          targetCountry: contextFill.beneficiaryDetails?.countryCode,
          targetBeneficiaryId: contextFill.beneficiaryDetails?.beneficiaryId,
          amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
          QuestionsAnswers: answers ? {QuestionAnswer: answers} : undefined,
        });
        if (response?.withError === true) {
          throw new Error(response);
        }

        if (response.body?.Questions?.Question?.length > 0) {
          throw new Error(response);
        }

        return {
          response,
          responseAML,
        };
      } else if (responseAML.body.amlTransactionCheckStatus === 'Blocked') {
        dispatch(SetToast(`${t('beneficiaries.messages.10')}`, 'danger'));
      } else if (responseAML.body.amlTransactionCheckStatus === 'Pending') {
        dispatch(SetToast(`${t('beneficiaries.messages.11')}`, 'warning'));
      } else {
        dispatch(SetToast(`${t('beneficiaries.messages.11')}`, 'warning'));
      }
    },
    [consumerId, dispatch, multiStepContext, t, userWallets]
  );

  const onSuccess = useCallback(
    (response, responseAML, purposeOfTransfer) => {
      API.setHeaderData({
        moneygramSignature: response.token,
        //clear aml security token
        xAmlSecurityToken: undefined,
      });
      multiStepContext.setValues({
        deliveryOption:
          multiStepContext.values.beneficiaryDetails?.deliveryOption,
        purposeOfTransfer: purposeOfTransfer,
        xAmlSecurityToken: responseAML.body.amlSecurityToken,
        amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
        validateResponse: response.body,
        OTP_Details: {
          purpose: '035',
          params: {
            amlTransactionCheckId: response.body.amlTransactionCheckId,
            AMOUNT: parseFloat(
              response.body.sendOriginalAmount ||
                response.body.sourceAmount?.value ||
                0
            ).toString(),
          },
        },
        paymentReferenceValue:
          multiStepContext.values?.beneficiaryDetails?.deliveryOption ===
          Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
            ? EnglishT('InTransfer.AnyRiaPayOutL.Label')
            : null,
        paymentSourceValue:
          multiStepContext.values?.beneficiaryDetails?.deliveryOption ===
          Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
            ? Util.Constants.TRANSFER_OPTIONS.RIA
            : null,
        resultData: {
          fees: response.body.totalFees,
          vat: response.body.feesVat,
          sendAmt: response.body.sendOriginalAmount,
          sendAmtTotal: response.body.totalAmountToCollect,
          receivedAmt: response.body.targetAmount?.value,
          receivedCurrency: response.body.targetAmount?.currency,
          // referenceNumber: response.body.externalTransactionReference,
          transactionRequestType: t('general.transactionRequestType.RIA_CASH'),
        },
        executeData: {
          ...response.body,
        },
        confirmationData: [
          {
            label: t('beneficiaries.serviceProvider'),
            value: t('general.transactionRequestType.RIA_CASH'),
            rightBtn: {
              label: t('Edit.Button'),
              icon: 'Edit',
              action: () => {
                multiStepContext.setValues({
                  activeStep: 1,
                });
              },
            },
          },
          {
            label: 'line',
            value: '',
          },
          {
            label: t('beneficiaries.internationalCreation.deliveryOption'),
            value: t(
              `beneficiaries.${multiStepContext.values.beneficiaryDetails?.deliveryOption}`
            ),
          },
          {
            label: 'line',
            value: '',
          },
          {
            label: t('IntTransfer.Confirmation.Label2'),
            value: _.find(Util.Constants.RIA_PURPOSE_OF_TRANSFER, {
              value: purposeOfTransfer,
            }).label,
            rightBtn: {
              label: t('Edit.Button'),
              icon: 'Edit',
              action: () => {
                multiStepContext.setValues({
                  activeStep: 2,
                });
              },
            },
          },
          {
            label: 'line',
            value: '',
          },
          ...(multiStepContext.values.beneficiaryDetails.deliveryOption ===
          Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
            ? [
                {
                  label: t('IntTransfer.TransactionPL.Label'),
                  value: t('InTransfer.AnyRiaPayOutL.Label'),
                },
                {
                  label: 'line',
                  value: '',
                },
              ]
            : []),
          {
            label: t('IntTransfer.Confirmation.Label3'),
            value: Util.Functions.MoneyFormat(
              response.body.targetAmount?.value
            ),
            currency: response.body.targetAmount?.currency + ' ',
            type: 'amount',
          },
          {
            label: 'line',
            value: '',
          },
          {
            label: t('IntTransfer.Confirmation.4'),
            value: Util.Functions.MoneyFormat(response.body.sendOriginalAmount),
            currency: t('general.sar'),
            type: 'amount',
            rightBtn: {
              label: t('Edit.Button'),
              icon: 'Edit',
              action: () => {
                multiStepContext.setValues({
                  activeStep: 0,
                });
              },
            },
          },
          {
            label: 'line',
            value: '',
          },
          {
            label: t('IntTransfer.ProviderDet.Label4'),
            value:
              '1 ' +
              t('general.sar') +
              ' = ' +
              response.body.urpayRate +
              ' ' +
              response.body.targetAmount?.currency,
            // currency: response.body.targetAmount?.currency,
            // type: 'amount',
          },
          {
            label: 'line',
            value: '',
          },
          {
            label: t('IntTransfer.Confirmation.Label6'),
            value: Util.Functions.MoneyFormat(response.body.totalFees),
            currency: t('general.sar'),
            type: 'amount',
          },
          {
            label: 'line',
            value: '',
          },
          {
            label: t('IntTransfer.Confirmation.Label7'),
            value: Util.Functions.MoneyFormat(response.body.feesVat),
            currency: t('general.sar'),
            type: 'amount',
          },
          {
            label: 'line',
            value: '',
          },
          {
            label: t('transfer.total'),
            keyColor: AppStylesV2.solid_black,
            value: Util.Functions.MoneyFormat(
              response.body.totalAmountToCollect
            ),
            bold: true,
            currency: t('general.sar'),
            type: 'amount',
          },
        ],
        activeStep: 3,
      });
    },
    [multiStepContext, t]
  );

  const onFailure = useCallback(
    (e) => {
      if (e.errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE) {
        multiStepContext.openRemainingBalanceModal();
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    },
    [dispatch, multiStepContext]
  );
  return {onFailure, validateTransfer, onSuccess};
};

export const useTransFastValidationHook = () => {
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const userWallets = useSelector(getUserWallets);
  const userConsumerId = useSelector(getUserConsumerId);

  const validateTransFastTransaction = useCallback(
    async (purposeOfTransfer, code) => {
      const isRefCode = isReferralCode(code);
      try {
        API.setHeaderData({
          'X-Sanction-Token':
            multiStepContext.values.beneficiaryDetails?.sanctionToken,
        });
        const responseAML =
          await API.API_Calls.MoneyGram.excuteAMLTrnasactionCheck({
            transactionType:
              Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER,
            sendAmount: parseFloat(
              multiStepContext.values.sarAmountIncludeFees
            ),
            sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
            senderInfo: {
              walletNumber: userWallets?.[0].id,
            },
            receiverInfo: {
              benificaryId:
                multiStepContext.values.beneficiaryDetails?.beneficiaryId,
              relationship:
                multiStepContext.values.beneficiaryDetails?.relationship,
              purposeOfTransaction:
                purposeOfTransfer ?? multiStepContext.values.purposeOfTransfer,
              nickname: multiStepContext.values.beneficiaryDetails?.nickName,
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
        API.setHeaderData({
          'X-Sanction-Token': undefined,
        });

        if (responseAML?.withError === true) {
          return Promise.reject(responseAML);
        } else if (responseAML.body.amlTransactionCheckStatus === 'Passed') {
          API.setHeaderData({
            xAmlSecurityToken: responseAML.body.amlSecurityToken,
          });
          const includeFees = multiStepContext.values.fromSAR
            ? !multiStepContext.values.includeFees
            : multiStepContext.values.includeFees;
          const response =
            await API.API_Calls.Transfast.validateTransFastTransfer({
              beneficiaryId:
                multiStepContext.values.beneficiaryDetails?.beneficiaryId,
              sourceWalletNumber: userWallets?.[0].id,
              sourceConsumerId: userConsumerId,
              deliveryOption:
                multiStepContext.values.beneficiaryDetails?.deliveryOption,
              sendAmount: Number(multiStepContext.values.sarAmountIncludeFees),
              transactionRequestType:
                Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_TRANSFAST,
              receiveCountry:
                multiStepContext.values.beneficiaryDetails?.countryCode,
              receiveCurrency:
                multiStepContext.values.beneficiaryDetails?.receiverCurrency,
              purposeOfTransaction:
                purposeOfTransfer ?? multiStepContext.values.purposeOfTransfer,
              amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
              sendAmountIncludingFees: includeFees,
              referralCode: isRefCode ? code : undefined,
              promoCode: code && !isRefCode ? code : undefined,
              receiveAmount: includeFees
                ? Number(multiStepContext.values.foreignAmountIncludeFees)
                : Number(multiStepContext.values.foreignAmount),
            });

          if (!response.withError) {
            API.setHeaderData({
              moneygramSignature: response.token,
              //clear aml security token
              xAmlSecurityToken: undefined,
            });

            return Promise.resolve({
              aml: responseAML.body,
              validate: response.body,
            });
          } else {
            return Promise.reject(responseAML.body.amlTransactionCheckStatus);
          }
        } else {
          return Promise.reject(responseAML);
        }
      } catch (err) {
        API.setHeaderData({
          'X-Sanction-Token': undefined,
        });
        return Promise.reject(err);
      }
    },
    [multiStepContext.values, userConsumerId, userWallets]
  );
  return {validateTransFastTransaction};
};

export const useH2HValidationHook = () => {
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const userWallets = useSelector(getUserWallets);
  const userConsumerId = useSelector(getUserConsumerId);
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const {AppStylesV2} = useTheme();
  const isOnScreen = useCheckOnScreen();

  return useCallback(
    async (purposeOfTransfer, code) => {
      try {
        API.setHeaderData({
          'X-Sanction-Token':
            multiStepContext.values.beneficiaryDetails?.sanctionToken,
        });
        const responseAML =
          await API.API_Calls.MoneyGram.excuteAMLTrnasactionCheck({
            transactionType:
              multiStepContext.values.beneficiaryDetails?.hostToHost
                ?.transactionRequestType,
            sendAmount: Number(multiStepContext.values.sarAmountIncludeFees),
            sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
            senderInfo: {walletNumber: userWallets?.[0].id},
            receiverInfo: {
              benificaryId:
                multiStepContext.values.beneficiaryDetails?.beneficiaryId,
              relationship:
                multiStepContext.values.beneficiaryDetails?.relationship,
              purposeOfTransaction: purposeOfTransfer,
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
        API.setHeaderData({
          'X-Sanction-Token': undefined,
        });

        if (responseAML?.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(responseAML.errorCode), 'danger')
          );
        } else if (responseAML.body.amlTransactionCheckStatus === 'Passed') {
          //set AML security token header
          API.setHeaderData({
            xAmlSecurityToken: responseAML.body.amlSecurityToken,
          });
          const includesFees = multiStepContext.values.fromSAR
            ? !multiStepContext.values.includeFees
            : multiStepContext.values.includeFees;
          const response =
            await API.API_Calls.TahweelAlrajhi.validateH2HTransfer({
              referralCode: code,
              amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
              sourceAmount: {
                currency: Util.Constants.CURRENCIES_LIST.SAR,
                value: multiStepContext.values.sarAmountIncludeFees,
              },
              targetAmount: {
                currency:
                  multiStepContext.values.beneficiaryDetails?.receiverCurrency,
                value: Number(multiStepContext.values.foreignAmount),
              },
              sendAmountIncludingFees: includesFees,
              sourceWalletNumber: userWallets?.[0].id,
              transactionRequestType:
                multiStepContext.values.beneficiaryDetails?.hostToHost
                  ?.transactionRequestType,
              targetBeneficiaryId:
                multiStepContext.values.beneficiaryDetails?.beneficiaryId,
              purposeOfTransfer: purposeOfTransfer,
              targetCountry:
                multiStepContext.values.beneficiaryDetails?.countryCode,
              sourceConsumerId: userConsumerId,
              receiveAmount: includesFees
                ? Number(multiStepContext.values.foreignAmountIncludeFees)
                : Number(multiStepContext.values.foreignAmount),
            });
          if (response?.withError === true || !isOnScreen.current) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            return;
          }
          API.setHeaderData({
            moneygramSignature: response.token,
            //clear aml security token
            xAmlSecurityToken: undefined,
          });
          const bankName = languageUtil.translate({
            ar: 'bankNameAr',
            en: 'bankNameEn',
          });
          multiStepContext.setValues({
            paymentReferenceValue:
              multiStepContext.values?.beneficiaryDetails?.deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT
                ? multiStepContext.values.beneficiaryDetails?.hostToHost
                    ?.accountNumber
                : multiStepContext.values?.beneficiaryDetails
                      ?.deliveryOption ===
                    Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                      .CASH_PICKUP
                  ? multiStepContext.values.beneficiaryDetails?.hostToHost?.bank
                      ?.bankNameEn ||
                    multiStepContext.values.beneficiaryDetails?.hostToHost
                      ?.bank?.[bankName]
                  : multiStepContext.values?.beneficiaryDetails
                        ?.deliveryOption ===
                      Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                        .WALLET_TRANSFER
                    ? multiStepContext.values.beneficiaryDetails?.hostToHost
                        ?.wallet?.walletName
                    : null,
            paymentSourceValue:
              multiStepContext.values?.beneficiaryDetails?.deliveryOption ===
                Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                  .BANK_DEPOSIT ||
              multiStepContext.values?.beneficiaryDetails?.deliveryOption ===
                Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
                ? multiStepContext.values.beneficiaryDetails?.hostToHost
                    ?.bank?.[bankName] ||
                  multiStepContext.values.beneficiaryDetails?.hostToHost?.bank
                    ?.bankNameEn
                : multiStepContext.values?.beneficiaryDetails
                      ?.deliveryOption ===
                    Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                      .WALLET_TRANSFER
                  ? multiStepContext.values.beneficiaryDetails?.hostToHost
                      ?.wallet?.walletName
                  : null,
            purposeOfTransfer: purposeOfTransfer,
            xAmlSecurityToken: responseAML.body.amlSecurityToken,
            amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
            validateResponse: response.body,
            OTP_Details: {
              purpose: Util.Constants.OTP_GENERATION_PURPOSE.H2H_TRANSFER,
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
              fees: response.body?.fees[0]?.feeAmount?.value,
              vat: response.body?.fees[0]?.vatAmount?.value,
              sendAmt: response.body?.sourceAmount?.value,
              sendAmtTotal: response.body?.totalAmountToCollect,
              receivedAmt: response.body?.targetAmount?.value,
              receivedCurrency: response.body?.targetAmount?.currency,
              transactionRequestType: t(
                'general.transactionRequestType.TAHEEL_ALRAJHI'
              ),
            },
            confirmationData: [
              {
                label: t('beneficiaries.serviceProvider'),
                value: t('beneficiaries.H2H'),
                rightBtn: {
                  label: t('Edit.Button'),
                  icon: 'Edit',
                  action: () => {
                    multiStepContext.setValues({
                      activeStep: 1,
                    });
                  },
                },
              },
              {
                label: 'line',
                value: '',
              },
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
              {
                label: t('IntTransfer.Confirmation.Label2'),
                value: _.find(Util.Constants.H2H_PURPOSE_OF_TRANSFER, {
                  value: purposeOfTransfer,
                }).label,
                rightBtn: {
                  label: t('Edit.Button'),
                  icon: 'Edit',
                  action: () => {
                    multiStepContext.setValues({
                      activeStep: 2,
                    });
                  },
                },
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
              ...(multiStepContext.values.beneficiaryDetails.hostToHost
                .deliveryOption === 'BANK_DEPOSIT'
                ? [
                    {
                      label: t('beneficiaries.bankName'),
                      // TODO check this flow
                      value:
                        multiStepContext.values.beneficiaryDetails?.hostToHost
                          ?.bank?.[bankName] ||
                        multiStepContext.values.beneficiaryDetails?.hostToHost
                          ?.bank?.bankNameEn,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                  ]
                : []),
              ...(multiStepContext.values.beneficiaryDetails.hostToHost
                .deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.WALLET_TRANSFER
                ? [
                    {
                      label: t('IntTransfer.Confirmation.Label9'),
                      value:
                        multiStepContext.values.beneficiaryDetails?.hostToHost
                          ?.wallet?.walletName,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                    {
                      label: t('dashboard.mobileNumber'),
                      value:
                        multiStepContext.values.beneficiaryDetails?.hostToHost
                          ?.wallet?.mobileCountryCode +
                        multiStepContext.values.beneficiaryDetails?.hostToHost
                          ?.wallet?.walletNumber,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                  ]
                : []),
              {
                label: t('IntTransfer.Confirmation.Label3'),
                value: Util.Functions.MoneyFormat(
                  response.body.targetAmount.value
                ),
                currency: response.body?.targetAmount.currency + ' ',
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('IntTransfer.Confirmation.4'),
                value: Util.Functions.MoneyFormat(
                  response.body?.sourceAmount.value
                ),
                currency: t('general.sar'),
                type: 'amount',
                rightBtn: {
                  label: t('Edit.Button'),
                  icon: 'Edit',
                  action: () => {
                    multiStepContext.setValues({
                      activeStep: 0,
                    });
                  },
                },
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('IntTransfer.ProviderDet.Label4'),
                value:
                  '1 ' +
                  t('general.sar') +
                  ' = ' +
                  response.body.rate +
                  ' ' +
                  response.body?.targetAmount.currency,
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('IntTransfer.Confirmation.Label6'),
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
                label: t('IntTransfer.Confirmation.Label7'),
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
                keyColor: AppStylesV2.solid_black,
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
            activeStep: 3,
          });

          return response;
        } else if (responseAML.body.amlTransactionCheckStatus === 'Blocked') {
          dispatch(SetToast(`${t('beneficiaries.messages.10')}`, 'danger'));
        } else if (responseAML.body.amlTransactionCheckStatus === 'Pending') {
          dispatch(SetToast(`${t('beneficiaries.messages.11')}`, 'warning'));
        } else {
          dispatch(SetToast(`${t('beneficiaries.messages.11')}`, 'warning'));
        }
      } catch (err) {
        API.setHeaderData({
          'X-Sanction-Token': undefined,
        });
        return Promise.reject(err);
      }
    },
    [dispatch, i18n?.language, multiStepContext, t, userConsumerId, userWallets]
  );
};

export const useWUValidationHook = (onFailure) => {
  const {AppStylesV2} = useTheme();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const userWallets = useSelector(getUserWallets);
  const consumerId = useSelector(getUserConsumerId);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const beneficiaryDetails = multiStepContext.values.beneficiaryDetails;
  // const isOnScreen = useCheckOnScreen();

  return useCallback(
    async (purposeOfTransfer, beneficiaryId, code) => {
      const isRefCode = isReferralCode(code);
      try {
        API.setHeaderData({
          'X-Sanction-Token':
            multiStepContext.values.beneficiaryDetails?.sanctionToken,
        });
        const responseAML =
          await API.API_Calls.MoneyGram.excuteAMLTrnasactionCheck({
            transactionType: Util.Functions.getWUTransactionType(
              beneficiaryDetails?.deliveryOption
            ),
            sendAmount: parseFloat(
              multiStepContext.values.sarAmountIncludeFees
            ),
            sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
            senderInfo: {
              walletNumber: userWallets?.[0].id,
            },
            receiverInfo: {
              benificaryId: beneficiaryId || beneficiaryDetails?.beneficiaryId,
              relationship: beneficiaryDetails?.relationship,
              purposeOfTransaction: purposeOfTransfer,
              nickname: beneficiaryDetails?.nickName,
              fatherName: beneficiaryDetails?.fatherName,
              grandFatherName: beneficiaryDetails?.grandFatherName,
              nameInLocalTransfer:
                beneficiaryDetails?.firstName +
                ' ' +
                beneficiaryDetails?.lastName,
              country: beneficiaryDetails?.countryCode,
              currency: beneficiaryDetails?.receiverCurrency,
            },
          });
        API.setHeaderData({
          'X-Sanction-Token': undefined,
        });
        if (responseAML.body.amlTransactionCheckStatus === 'Passed') {
          //set AML security token header
          API.setHeaderData({
            xAmlSecurityToken: responseAML.body.amlSecurityToken,
          });
          const includesFees = multiStepContext.values.fromSAR
            ? !multiStepContext.values.includeFees
            : multiStepContext.values.includeFees;
          const isUSACashPickup = isUSACashPickupWU(
            beneficiaryDetails?.countryCode,
            beneficiaryDetails?.receiverCurrency,
            beneficiaryDetails?.deliveryOption
          );

          const response = await API.API_Calls.WesternUnion.validateWUTransfer({
            sendCurrency: 'SAR',
            beneficiaryId: beneficiaryId || beneficiaryDetails?.beneficiaryId,
            sourceWalletNumber: userWallets?.[0].id,
            sourceConsumerId: consumerId,
            deliveryOption: beneficiaryDetails?.deliveryOption,
            sendAmount: parseFloat(
              multiStepContext.values.sarAmountIncludeFees
            ),
            transactionRequestType: Util.Functions.getWUTransactionType(
              beneficiaryDetails?.deliveryOption
            ),
            receiveCountry: beneficiaryDetails?.countryCode,
            receiveCurrency: beneficiaryDetails?.receiverCurrency,
            purposeOfTransaction: purposeOfTransfer,
            amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
            sendAmountIncludingFees: includesFees,
            receiverPurposeOfTransfer:
              beneficiaryDetails?.westernUnion?.receiverPurposeOfTransfer,
            referralCode: isRefCode ? code : undefined,
            promoCode: code && !isRefCode ? code : undefined,
            receiveAmount: includesFees
              ? Number(multiStepContext.values.foreignAmountIncludeFees)
              : Number(multiStepContext.values.foreignAmount),
            ...(isUSACashPickup && {
              state: beneficiaryDetails?.westernUnion?.state,
            }),
          });

          API.setHeaderData({
            moneygramSignature: response.token,
            //clear aml security token
            xAmlSecurityToken: undefined,
          });
          multiStepContext.setValues({
            paymentReferenceValue:
              multiStepContext.values?.beneficiaryDetails?.deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT
                ? beneficiaryDetails?.westernUnion?.accountNumber
                : multiStepContext.values?.beneficiaryDetails
                      ?.deliveryOption ===
                    Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                      .CASH_PICKUP
                  ? t(
                      'general.transactionRequestType.PAYOUTLOCATION_WESTERN_UNION'
                    )
                  : beneficiaryDetails?.westernUnion?.walletAccountNumber,
            paymentSourceValue:
              multiStepContext.values?.beneficiaryDetails?.deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT
                ? beneficiaryDetails?.westernUnion?.bankName
                : multiStepContext.values?.beneficiaryDetails
                      ?.deliveryOption ===
                    Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                      .CASH_PICKUP
                  ? Util.Constants.TRANSFER_OPTIONS.WU
                  : beneficiaryDetails?.westernUnion?.walletFullName,
            deliveryOption: beneficiaryDetails?.deliveryOption,
            purposeOfTransfer: purposeOfTransfer,
            xAmlSecurityToken: responseAML.body.amlSecurityToken,
            amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
            validateResponse: response.body,
            OTP_Details: {
              purpose: '013',
              params: {
                amlTransactionCheckId: response.body.amlTransactionCheckId,
                AMOUNT: parseFloat(response.body.sendAmount).toString(),
              },
            },
            resultData: {
              fees: response.body.totalFees,
              vat: response.body.feesVat,
              sendAmt: response.body.sendOriginalAmount,
              sendAmtTotal: response.body.sendAmount,
              receivedAmt: response.body.receiveAmount,
              receivedCurrency: response.body.receiveCurrency,
              referenceNumber: response.body.externalTransactionReference,
              transactionRequestType: t(
                'general.transactionRequestType.PAY_WESTERN_UNION'
              ),
            },
            executeData: {
              ...response.body,
            },
            confirmationData: [
              {
                label: t('beneficiaries.serviceProvider'),
                value: t('beneficiaries.westernUnion'),
                rightBtn: {
                  label: t('Edit.Button'),
                  icon: 'Edit',
                  action: () => {
                    multiStepContext.setValues({
                      activeStep: 1,
                    });
                  },
                },
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('beneficiaries.internationalCreation.deliveryOption'),
                value: t(`beneficiaries.${beneficiaryDetails?.deliveryOption}`),
              },
              {
                label: 'line',
                value: '',
              },
              ...(multiStepContext.values.deliveryOption === 'WILL_CALL'
                ? [
                    {
                      label: t('IntTransfer.TFastPayout.Label1'),
                      value: t(
                        'general.transactionRequestType.PAYOUTLOCATION_WESTERN_UNION'
                      ),
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                  ]
                : []),
              {
                label: t('IntTransfer.Confirmation.Label2'),
                value: _.find(
                  Util.Constants.WESTERN_UNION_PURPOSE_OF_TRANSFER,
                  {
                    value: purposeOfTransfer,
                  }
                ).label,
                rightBtn: {
                  label: t('Edit.Button'),
                  icon: 'Edit',
                  action: () => {
                    multiStepContext.setValues({
                      activeStep: 2,
                    });
                  },
                },
              },
              {
                label: 'line',
                value: '',
              },
              ...(beneficiaryDetails?.deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.WALLET_TRANSFER
                ? [
                    {
                      label: t('IntTransfer.Confirmation.Label9'),
                      value: beneficiaryDetails?.westernUnion?.walletFullName,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                    {
                      label: t(t('dashboard.mobileNumber')),
                      value:
                        beneficiaryDetails?.westernUnion?.walletAccountNumber,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                  ]
                : []),
              ...(beneficiaryDetails?.deliveryOption === 'BANK_DEPOSIT'
                ? [
                    {
                      label: t('beneficiaries.bankName'),
                      value: beneficiaryDetails?.westernUnion?.bankName,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                    {
                      label: t('beneficiaries.accountNumber'),
                      value: beneficiaryDetails?.westernUnion?.accountNumber,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                  ]
                : []),
              {
                label: t('IntTransfer.Confirmation.Label3'),
                value: Util.Functions.MoneyFormat(response.body.receiveAmount),
                currency: response.body.receiveCurrency + ' ',
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('IntTransfer.Confirmation.4'),
                value: Util.Functions.MoneyFormat(
                  response.body.sendOriginalAmount
                ),
                currency: t('general.sar'),
                type: 'amount',
                rightBtn: {
                  label: t('Edit.Button'),
                  icon: 'Edit',
                  action: () => {
                    multiStepContext.setValues({
                      activeStep: 0,
                    });
                  },
                },
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('IntTransfer.ProviderDet.Label4'),
                value:
                  '1 ' +
                  t('general.sar') +
                  ' = ' +
                  response.body.urpayRate +
                  ' ' +
                  response.body.receiveCurrency,
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('IntTransfer.Confirmation.Label6'),
                value: Util.Functions.MoneyFormat(response.body.totalFees),
                currency: t('general.sar'),
                type: 'amount',
                rightBtn:
                  beneficiaryDetails?.countryCode === 'PAK' &&
                  beneficiaryDetails?.deliveryOption ===
                    Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                      .BANK_DEPOSIT &&
                  response.body.totalFees > 0
                    ? {
                        icon: 'Icon-Info',
                        cornerRadius: 100,
                        iconSize: 25,
                        iconFill: AppStylesV2.content_secondary,
                        style: {
                          borderRadius: 100,
                          width: 30,
                          height: 30,
                          alignSelf: 'center',
                          backgroundColor: 'transparent',
                        },
                        action: multiStepContext.openApplyFeesInfo,
                      }
                    : undefined,
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('IntTransfer.Confirmation.Label7'),
                value: Util.Functions.MoneyFormat(response.body.feesVat),
                currency: t('general.sar'),
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('transfer.total'),
                keycolor: AppStylesV2.content_heading,
                value: Util.Functions.MoneyFormat(response.body.sendAmount),
                bold: true,
                currency: t('general.sar'),
                type: 'amount',
              },
            ],
            activeStep: 3,
          });
        } else if (responseAML.body.amlTransactionCheckStatus === 'Blocked') {
          onFailure?.();
          dispatch(SetToast(`${t('beneficiaries.messages.10')}`, 'danger'));
        } else if (responseAML.body.amlTransactionCheckStatus === 'Pending') {
          dispatch(SetToast(`${t('beneficiaries.messages.11')}`, 'warning'));
        } else {
          dispatch(SetToast(`${t('beneficiaries.messages.11')}`, 'warning'));
        }
      } catch (e) {
        API.setHeaderData({
          'X-Sanction-Token': undefined,
        });
        if (e.errorCode === API.CONSTANTS.ERRORS.WU_RECEIVER_DOB) {
          multiStepContext.setValues({
            activeStep: 7,
            WUValidateJourney: {
              purposeOfTransfer: purposeOfTransfer,
            },
          });
        } else if (e.errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE) {
          multiStepContext.openRemainingBalanceModal();
        } else {
          onFailure?.();
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
      }
    },
    [
      multiStepContext.values,
      userWallets,
      consumerId,
      dispatch,
      t,
      beneficiaryDetails,
      AppStylesV2,
    ]
  );
};

export const useMGValidationHook = () => {
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const userWallets = useSelector(getUserWallets);
  const userConsumerId = useSelector(getUserConsumerId);
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const {AppStylesV2} = useTheme();
  const beneficiaryDetails = multiStepContext.values.beneficiaryDetails;
  const consumerId = useSelector(getUserConsumerId);
  const userOccupation = useSelector(getUserOccupation);
  const bankName = i18n.language === 'ar' ? 'bankNameAr' : 'bankNameEn';
  return useCallback(
    async (purposeOfTransfer, code) => {
      const isRefCode = isReferralCode(code);
      // if (isRefCode && code.trim() === code?.trim()) {
      //   return Promise.reject('SELF');
      // }
      const referralOrPromoCodeKey = isRefCode ? 'referralCode' : 'promoCode';
      try {
        API.setHeaderData({
          'X-Sanction-Token':
            multiStepContext.values.beneficiaryDetails?.sanctionToken,
        });
        const responseAML =
          await API.API_Calls.MoneyGram.excuteAMLTrnasactionCheck({
            transactionType:
              Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
            sendAmount: parseFloat(
              multiStepContext.values.sarAmountIncludeFees ||
                multiStepContext?.values?.amount
            ),
            sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
            senderInfo: {
              walletNumber: userWallets?.[0].id,
            },
            receiverInfo: {
              benificaryId: beneficiaryDetails?.beneficiaryId,
              relationship: beneficiaryDetails?.relationship,
              purposeOfTransaction: purposeOfTransfer,
              nickname: beneficiaryDetails?.nickName,
              firstNameMG: beneficiaryDetails?.firstName,
              lastNameMG: beneficiaryDetails?.lastName,
              fatherName: beneficiaryDetails?.fatherName,
              grandFatherName: beneficiaryDetails?.grandFatherName,
              nameInLocalTransfer:
                beneficiaryDetails?.firstName +
                ' ' +
                beneficiaryDetails?.lastName,

              mobileNumber: `${beneficiaryDetails?.receiverPhoneCountryCode}${beneficiaryDetails.mobile}`,
              country: beneficiaryDetails?.countryCode,
              currency: beneficiaryDetails?.receiverCurrency,
            },
          });
        API.setHeaderData({
          'X-Sanction-Token': undefined,
        });
        if (responseAML?.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(responseAML.errorCode), 'danger')
          );
          return Promise.reject(responseAML);
        } else if (responseAML.body.amlTransactionCheckStatus === 'Passed') {
          //set AML security token header
          API.setHeaderData({
            xAmlSecurityToken: responseAML.body.amlSecurityToken,
          });
          const includesFees = multiStepContext.values.fromSAR
            ? !multiStepContext.values.includeFees
            : multiStepContext.values.includeFees;
          const response =
            await API.API_Calls.MoneyGram.validateMoneyGramTransfer({
              beneficiaryId: beneficiaryDetails?.beneficiaryId,
              sourceWalletNumber: userWallets?.[0].id,
              sourceConsumerId: consumerId,
              deliveryOption: beneficiaryDetails?.deliveryOption,
              sendAmount: parseFloat(
                multiStepContext.values.sarAmountIncludeFees ||
                  multiStepContext?.values?.amount
              ),
              sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
              transactionRequestType:
                Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
              receiveCountry: beneficiaryDetails?.countryCode,
              receiveCurrency: beneficiaryDetails?.receiverCurrency,
              receiverFirstName: beneficiaryDetails?.firstName,
              receiverLastName: beneficiaryDetails?.lastName,
              receiverPhoneCountryCode:
                beneficiaryDetails?.receiverPhoneCountryCode,
              receiverPhoneNumber: beneficiaryDetails?.mobile,
              purposeOfTransaction: purposeOfTransfer,
              accountNumber:
                beneficiaryDetails?.moneyGram?.iban ||
                beneficiaryDetails?.moneyGram?.accountNumber,
              receiveAgentID: beneficiaryDetails?.moneyGram?.agentId,
              senderOccupation: userOccupation,
              amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
              receiverRelationship: beneficiaryDetails?.relationship,
              sendAmountIncludingFees: includesFees ? 'Y' : 'N',
              // multiStepContext.values.includeFees === true ? 'Y' : 'N',
              receiverDynamicFields: {
                keyValuePair:
                  multiStepContext.values.beneficiaryDetails?.moneyGram?.dynamicFields?.map(
                    (x) => {
                      if (x.BANKNAME) {
                        const bankName = x.BANKNAME?.split('-')[0];
                        return {BANKNAME: bankName};
                      } else {
                        return x;
                      }
                    }
                  ),
              },
              receiveAmount: includesFees
                ? Number(multiStepContext.values.foreignAmountIncludeFees)
                : Number(multiStepContext.values.foreignAmount),
              ...(code?.length > 0 ? {[referralOrPromoCodeKey]: code} : {}),
            });
          if (!response.withError) {
            API.setHeaderData({
              moneygramSignature: response.body.token,
              //clear aml security token
              xAmlSecurityToken: undefined,
            });
            const mgBank =
              multiStepContext.values.beneficiaryDetails?.moneyGram?.bank?.[
                bankName
              ] ||
              multiStepContext.values.beneficiaryDetails?.moneyGram?.[
                bankName
              ] ||
              multiStepContext.values.beneficiaryDetails?.moneyGram?.bank
                ?.bankName ||
              multiStepContext.values.beneficiaryDetails?.moneyGram?.[
                bankName
              ] ||
              multiStepContext?.values?.beneficiaryDetails?.moneyGram?.dynamicFields
                ?.find((obj) => obj.BANKNAME !== undefined)
                ?.BANKNAME?.split('-')
                ?.slice(1)
                ?.join('-');
            multiStepContext.setValues({
              paymentReferenceValue:
                multiStepContext.values?.beneficiaryDetails?.deliveryOption ===
                Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT
                  ? beneficiaryDetails?.moneyGram?.iban ||
                    beneficiaryDetails?.moneyGram?.accountNumber
                  : multiStepContext.values?.beneficiaryDetails
                        ?.deliveryOption ===
                      Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                        .CASH_PICKUP
                    ? t('InTransfer.ToTrans2.Label1')
                    : beneficiaryDetails?.moneyGram?.iban ||
                      beneficiaryDetails?.moneyGram?.accountNumber,
              paymentSourceValue:
                multiStepContext.values?.beneficiaryDetails?.deliveryOption ===
                Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT
                  ? mgBank
                  : multiStepContext.values?.beneficiaryDetails
                        ?.deliveryOption ===
                      Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                        .CASH_PICKUP
                    ? Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
                    : mgBank,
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
                  mgiTransactionSessionID:
                    response.body.mgiTransactionSessionID,
                  amlTransactionCheckId: response.body.amlId,
                  AMOUNT: parseFloat(
                    response.body.feeInfo.sendAmounts.sendAmount
                  ).toString(),
                },
              },
              resultData: {
                fees: response.body.feeInfo.sendAmounts.totalSendFees,
                vat: response.body.feeInfo.totalVatAmount,
                sendAmt: response.body.feeInfo.sendAmounts.sendAmount,
                sendAmtTotal:
                  response.body.feeInfo.sendAmounts.totalAmountToCollect,
                receivedAmt: response.body.feeInfo.validReceiveAmount
                  ? response.body.feeInfo.validReceiveAmount
                  : response.body.feeInfo.receiveAmounts.totalReceiveAmount,
                receivedCurrency: response.body.feeInfo.validReceiveCurrency
                  ? response.body.feeInfo.validReceiveCurrency
                  : response.body.feeInfo.receiveAmounts.payoutCurrency,
                transactionRequestType: t(
                  'general.transactionRequestType.PAY_MONEY_GRAM'
                ),
              },
              executeData: {
                ...response.body,
              },
              confirmationData: [
                {
                  label: t('beneficiaries.serviceProvider'),
                  value: t('beneficiaries.moneyGram'),
                  rightBtn: {
                    label: t('Edit.Button'),
                    icon: 'Edit',
                    action: () => {
                      multiStepContext.setValues({
                        activeStep: 1,
                      });
                    },
                  },
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t(
                    'beneficiaries.internationalCreation.deliveryOption'
                  ),
                  value: Util.Functions.GetDeliveryOptionLabelValue(
                    multiStepContext.values.beneficiaryDetails?.countryCode,
                    multiStepContext.values.beneficiaryDetails?.deliveryOption,
                    'MoneyGram'
                  ),
                },
                {
                  label: 'line',
                  value: '',
                },

                ...(multiStepContext.values.deliveryOption === 'WILL_CALL'
                  ? [
                      {
                        label: t('IntTransfer.MGramPayout.Label1'),
                        value: t('InTransfer.ToTrans2.Label1'),
                      },
                      {
                        label: 'line',
                        value: '',
                      },
                    ]
                  : []),
                {
                  label: t('IntTransfer.Confirmation.Label2'),
                  value: _.find(Util.Constants.MONEY_GRAM_PURPOSE_OF_TRANSFER, {
                    value: purposeOfTransfer,
                  }).label,
                  rightBtn: {
                    label: t('Edit.Button'),
                    icon: 'Edit',
                    action: () => {
                      multiStepContext.setValues({
                        activeStep: 2,
                      });
                    },
                  },
                },
                {
                  label: 'line',
                  value: '',
                },
                ...(multiStepContext.values?.beneficiaryDetails
                  ?.deliveryOption === 'DIRECT_TO_ACCT'
                  ? [
                      {
                        label: t('IntTransfer.Confirmation.Label9'),
                        value: multiStepContext.values?.walletName,
                      },
                      {
                        label: 'line',
                        value: '',
                      },
                    ]
                  : []),
                {
                  label: t('IntTransfer.Confirmation.Label3'),
                  value: Util.Functions.MoneyFormat(
                    response.body.feeInfo.validReceiveAmount
                      ? response.body.feeInfo.validReceiveAmount
                      : response.body.feeInfo.receiveAmounts.totalReceiveAmount
                  ),
                  currency: response.body.feeInfo.validReceiveCurrency
                    ? response.body.feeInfo.validReceiveCurrency
                    : response.body.feeInfo.receiveAmounts.payoutCurrency + ' ',
                  type: 'amount',
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('IntTransfer.Confirmation.4'),
                  value: Util.Functions.MoneyFormat(
                    response.body.feeInfo.sendAmounts.sendAmount
                  ),
                  currency: t('general.sar'),
                  type: 'amount',
                  rightBtn: {
                    label: t('Edit.Button'),
                    icon: 'Edit',
                    action: () => {
                      multiStepContext.setValues({
                        activeStep: 0,
                      });
                    },
                  },
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('IntTransfer.ProviderDet.Label4'),
                  value:
                    '1 ' +
                    t('general.sar') +
                    ' = ' +
                    multiStepContext.values.exchangeRate +
                    ' ' +
                    response.body.feeInfo.validReceiveCurrency
                      ? response.body.feeInfo.validReceiveCurrency
                      : response.body.feeInfo.receiveAmounts.payoutCurrency,
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('IntTransfer.Confirmation.Label6'),
                  value: Util.Functions.MoneyFormat(
                    response.body.feeInfo.sendAmounts.totalSendFees
                  ),
                  currency: t('general.sar'),
                  type: 'amount',
                  rightBtn:
                    multiStepContext.values.beneficiaryDetails?.countryCode ===
                      'PAK' &&
                    multiStepContext.values.beneficiaryDetails
                      ?.deliveryOption === 'BANK_DEPOSIT' &&
                    response.body.feeInfo.sendAmounts.totalSendFees > 0
                      ? {
                          icon: 'Icon-Info',
                          cornerRadius: 100,
                          iconSize: 25,
                          iconFill: AppStylesV2.content_secondary,
                          style: {
                            borderRadius: 100,
                            width: 30,
                            height: 30,
                            alignSelf: 'center',
                            backgroundColor: 'transparent',
                          },
                          action: multiStepContext.openApplyFeesInfo,
                        }
                      : undefined,
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('IntTransfer.Confirmation.Label7'),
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
                  keycolor: AppStylesV2.content_heading,
                  value: Util.Functions.MoneyFormat(
                    response.body.feeInfo.sendAmounts.totalAmountToCollect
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
            return Promise.resolve({
              aml: responseAML.body,
              validate: response.body,
            });
          } else {
            multiStepContext.setValues({
              errorCode: response?.errorCode,
            });
            return Promise.reject(responseAML.body.amlTransactionCheckStatus);
          }
        } else if (responseAML.body.amlTransactionCheckStatus === 'Blocked') {
          dispatch(SetToast(`${t('beneficiaries.messages.10')}`, 'danger'));
          return Promise.resolve();
        } else if (responseAML.body.amlTransactionCheckStatus === 'Pending') {
          dispatch(SetToast(`${t('beneficiaries.messages.11')}`, 'warning'));
          return Promise.resolve();
        } else {
          dispatch(SetToast(`${t('beneficiaries.messages.11')}`, 'warning'));
          return Promise.reject(responseAML);
        }
      } catch (err) {
        API.setHeaderData({
          'X-Sanction-Token': undefined,
        });
        return Promise.reject(err);
      }
    },
    [multiStepContext, userConsumerId, userWallets, consumerId, dispatch, t]
  );
};

export const isMtoSupported = (mto, beneficiaryDetails) => {
  switch (mto) {
    case Util.Constants.TRANSFER_OPTIONS.TRANSFAST:
      if (
        beneficiaryDetails?.deliveryOption ===
          Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT &&
        !(
          beneficiaryDetails?.transfast?.bankId ||
          beneficiaryDetails?.transfast?.branchId
        )
      ) {
        return false;
      }
      break;
    case Util.Constants.TRANSFER_OPTIONS.WU:
      if (
        beneficiaryDetails?.deliveryOption ===
          Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT &&
        !(
          beneficiaryDetails?.westernUnion?.bankId ||
          beneficiaryDetails?.westernUnion?.branchId
        )
      ) {
        return false;
      }
      break;
    case Util.Constants.TRANSFER_OPTIONS.H2H:
      if (
        beneficiaryDetails.deliveryOption ===
          Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT &&
        !beneficiaryDetails.hostToHost?.bank?.bankId
      ) {
        return false;
      }
      break;
  }
  return true;
};

export const filterMtoList = (list, beneficiaryDetails) => {
  return list?.filter((mto) =>
    isMtoSupported(typeof mto === 'string' ? mto : mto.mto, beneficiaryDetails)
  );
};

export const useCheckMissingDetails = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  return useCallback(
    async (beneficiaryDetails, mto, onSuccess) => {
      if (
        beneficiaryDetails.countryCode === 'IND' &&
        beneficiaryDetails.deliveryOption ===
          Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT &&
        mto === Util.Constants.TRANSFER_OPTIONS.WU &&
        beneficiaryDetails?.westernUnion?.receiverPurposeOfTransfer ===
          undefined
      ) {
        navigation.navigate(
          ModalRoutes.REMITTANCE.WU_INDIA_BEN_DETAILS_RECEIVER_PURPOSE,
          {
            beneficiaryDetails,
            onSuccess: onSuccess,
          }
        );
        return false;
      }
      if (
        beneficiaryDetails.updatesNeeded === 'mobile' &&
        mto === Util.Constants.TRANSFER_OPTIONS.TRANSFAST
      ) {
        navigation.navigate(
          ModalRoutes.REMITTANCE.TRANSFAST_LEBANON_BENEFICIARY_DETAILS,
          {
            beneficiaryDetails,
            onSuccess: onSuccess,
          }
        );
        return false;
      }
      if (beneficiaryDetails.updatesNeeded?.length > 1) {
        navigation.navigate(
          ModalRoutes.REMITTANCE.INTERNATIONAL_BENEFICIARY_REQUIRED_UPDATE_MG,
          {
            beneficiaryDetails,
            onSuccess: onSuccess,
          }
        );
        return false;
      }

      if (
        beneficiaryDetails.countryCode === 'IND' &&
        beneficiaryDetails.deliveryOption ===
          Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT &&
        beneficiaryDetails.moneyGram?.dynamicFields?.find(
          (s) => Object.keys(s)[0] === 'BANKNAME'
        ) === undefined
      ) {
        try {
          const arrayWithBankIdentifier =
            beneficiaryDetails?.moneyGram?.dynamicFields?.filter((field) => {
              const key = Object.keys(field);
              return key[0] === 'RECEIVERBANKIDENTIFIER';
            });
          if (arrayWithBankIdentifier?.length > 0) {
            const identifier =
              arrayWithBankIdentifier?.[0]?.RECEIVERBANKIDENTIFIER;

            if (identifier) {
              const response =
                await API.API_Calls.Beneficiaries.getBankfromIFSC({
                  ifscCode: identifier,
                });
              const bankName = identifier + '-' + response.body.bank.bankNameEn;
              const beneficiaryResponse =
                await API.API_Calls.Beneficiaries.editBeneficiaryDetails({
                  beneficiaryId: beneficiaryDetails.beneficiaryId,
                  moneyTransferOperators: {
                    moneyGram: {
                      dynamicFields: {
                        keyValuePair: [
                          {
                            BANKNAME: bankName,
                          },
                        ],
                      },
                    },
                  },
                });

              if (onSuccess) {
                await onSuccess(beneficiaryResponse.body.beneficiaryId);
              }
            }
          }
          return true;
        } catch (e) {
          dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
          return false;
        }
      }
      switch (mto) {
        case Util.Constants.TRANSFER_OPTIONS.RIA:
          if (
            !beneficiaryDetails.moneyTransferOperators?.includes(
              Util.Constants.TRANSFER_OPTIONS.RIA
            ) &&
            beneficiaryDetails.deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
          ) {
            try {
              const beneficiaryResponse =
                await API.API_Calls.Beneficiaries.editBeneficiaryDetails({
                  accountHolderName: beneficiaryDetails.accountHolderName,
                  beneficiaryId: beneficiaryDetails.beneficiaryId,
                  nickName: beneficiaryDetails.nickName,
                  relationship: beneficiaryDetails.relationship,
                  moneyTransferOperators: {
                    ria: {},
                  },
                });

              if (beneficiaryResponse.withError) {
                throw new Error(beneficiaryResponse);
              }
              await onSuccess(beneficiaryResponse.body.beneficiaryId);
              return true;
            } catch (e) {
              dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
              return false;
            }
          }
          break;
        case Util.Constants.TRANSFER_OPTIONS.MONEYGRAM:
          if (
            !beneficiaryDetails.moneyTransferOperators?.includes(
              Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
            )
          ) {
            const deliveryOption = beneficiaryDetails?.deliveryOption;
            const currency = beneficiaryDetails?.receiverCurrency;
            const country = beneficiaryDetails?.countryCode;

            if (
              deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
            ) {
              const responseAgent =
                await API.API_Calls.MoneyGram.getMoneyGramAgentId({
                  countryIso3Code: country,
                  currencyIso3Code: currency,
                  deliveryOptionCode: deliveryOption,
                });
              const agentID = responseAgent?.body?.defaultAgentId;

              const responseDynamicFields =
                await API.API_Calls.MoneyGram.getMoneyGramBeneficiaryDynamicFields(
                  {
                    deliveryOption: deliveryOption,
                    receiveCountry: country,
                    receiveCurrency: currency,
                    receiveAgentID: agentID,
                  }
                );
              if (_.isEmpty(responseDynamicFields.body)) {
                const response =
                  await API.API_Calls.Beneficiaries.editBeneficiaryDetails({
                    accountHolderName: beneficiaryDetails.accountHolderName,
                    beneficiaryId: beneficiaryDetails.beneficiaryId,
                    nickName: beneficiaryDetails.nickName,
                    relationship: beneficiaryDetails.relationship,
                    moneyTransferOperators: {
                      moneyGram: {
                        agentId: agentID,
                        dynamicFields: {},
                      },
                    },
                  });
                await onSuccess(response.body.beneficiaryId);
              } else {
                navigation.navigate(
                  PRV_Routes.REMITTANCE.MONEYGRAM_BENEFICIARY_DETAILS_FORM,
                  {
                    beneficiaryDetails: beneficiaryDetails,
                    onSuccess: onSuccess,
                    dynamicFields: responseDynamicFields,
                    agentId: agentID,
                  }
                );
              }
              return;
            }

            navigation.navigate(
              PRV_Routes.REMITTANCE.MONEYGRAM_BENEFICIARY_DETAILS_FORM,
              {
                beneficiaryDetails: beneficiaryDetails,
                onSuccess: onSuccess,
              }
            );
            return;
          }
          break;
        case Util.Constants.TRANSFER_OPTIONS.TRANSFAST:
          if (
            beneficiaryDetails.moneyTransferOperators?.includes(
              Util.Constants.TRANSFER_OPTIONS.TRANSFAST
            )
          ) {
            return true;
          }
          let noRequiredFieldsFlag;
          try {
            if (
              !beneficiaryDetails.moneyTransferOperators.includes(
                Util.Constants.TRANSFER_OPTIONS.TRANSFAST
              )
            ) {
              const response =
                await API.API_Calls.Transfast.getTransFastRequiredFields({
                  receiverCountryIsoCode: beneficiaryDetails?.countryCode,
                  receiverCurrencyIsoCode: beneficiaryDetails?.receiverCurrency,
                  deliveryOption: beneficiaryDetails?.deliveryOption,
                });

              noRequiredFieldsFlag = !response.body;
              if (
                isEmpty(response.body) &&
                beneficiaryDetails.deliveryOption === 'WILL_CALL'
              ) {
                try {
                  const beneficiaryResponse =
                    await API.API_Calls.Beneficiaries.editBeneficiaryDetails({
                      accountHolderName: beneficiaryDetails.accountHolderName,
                      beneficiaryId: beneficiaryDetails.beneficiaryId,
                      nickName: beneficiaryDetails.nickName,
                      relationship: beneficiaryDetails.relationship,
                      moneyTransferOperators: {
                        transfast: {
                          citizenship: beneficiaryDetails.countryCode,
                        },
                      },
                    });

                  if (onSuccess) {
                    await onSuccess(beneficiaryResponse.body.beneficiaryId);
                  }
                  return true;
                } catch (e) {
                  dispatch(
                    SetToast(API.getErrorMessage(e.errorCode), 'danger')
                  );
                  return false;
                }
              }
            }
          } catch (e) {
            noRequiredFieldsFlag = false;
          }
          if (noRequiredFieldsFlag === false) {
            navigation.navigate(
              PRV_Routes.REMITTANCE.TRANSFAST_BENEFICIARY_DETAILS_FORM,
              {
                beneficiaryDetails: beneficiaryDetails,
                //check merge conflict
                firstTime: true,
                onSuccess: onSuccess,
              }
            );
            return false;
          }
          break;
        case Util.Constants.TRANSFER_OPTIONS.H2H:
          if (
            beneficiaryDetails.deliveryOption ===
            Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.WALLET_TRANSFER
          ) {
            if (
              beneficiaryDetails.hostToHost?.wallet?.walletName === undefined
            ) {
              navigation.navigate(
                PRV_Routes.REMITTANCE.H2H_WALLET_BENEFICIARY_DETAILS_FORM,
                {
                  beneficiaryDetails: beneficiaryDetails,
                  onSuccess: onSuccess,
                }
              );
              return false;
            }
            break;
          }
          if (
            !beneficiaryDetails.hostToHost?.bank?.bankId ||
            beneficiaryDetails.updatesNeeded === 'h2h'
          ) {
            navigation.navigate(
              PRV_Routes.REMITTANCE.H2H_BENEFICIARY_DETAILS_FORM,
              {
                beneficiaryDetails: beneficiaryDetails,
                //check merge conflict
                //firstTime: true,
                onSuccess: onSuccess,
              }
            );
            return false;
          }
          break;
        case Util.Constants.TRANSFER_OPTIONS.WU:
          const isUSACashPickup = isUSACashPickupWU(
            beneficiaryDetails.countryCode,
            beneficiaryDetails.receiverCurrency,
            beneficiaryDetails.deliveryOption
          );

          // Check if state is missing for USA Cash Pickup
          if (isUSACashPickup && !beneficiaryDetails?.westernUnion?.state) {
            navigation.navigate(
              PRV_Routes.REMITTANCE.WU_BENEFICIARY_DETAILS_FORM,
              {
                beneficiaryDetails: beneficiaryDetails,
                onSuccess: onSuccess,
              }
            );
            return false;
          }

          if (
            !beneficiaryDetails.moneyTransferOperators?.includes(
              Util.Constants.TRANSFER_OPTIONS.WU
            )
          ) {
            try {
              // Handle migration from MG to WU for USA Cash Pickup
              if (isUSACashPickup) {
                navigation.navigate(
                  PRV_Routes.REMITTANCE.WU_BENEFICIARY_DETAILS_FORM,
                  {
                    beneficiaryDetails: beneficiaryDetails,
                    onSuccess: onSuccess,
                  }
                );
                return false;
              }

              if (
                beneficiaryDetails.deliveryOption ===
                  Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                    ?.WALLET_TRANSFER &&
                beneficiaryDetails?.westernUnion?.walletName === undefined
              ) {
                navigation.navigate(
                  PRV_Routes.REMITTANCE.WU_BENEFICIARY_DETAILS_FORM,
                  {
                    beneficiaryDetails: beneficiaryDetails,
                    onSuccess: onSuccess,
                  }
                );
                return false;
              }
              const beneficiaryResponse =
                await API.API_Calls.Beneficiaries.editBeneficiaryDetails({
                  accountHolderName: beneficiaryDetails.accountHolderName,
                  beneficiaryId: beneficiaryDetails.beneficiaryId,
                  nickName: beneficiaryDetails.nickName,
                  relationship: beneficiaryDetails.relationship,
                  moneyTransferOperators: {
                    westernUnion: {},
                  },
                });

              if (onSuccess) {
                await onSuccess(beneficiaryResponse.body.beneficiaryId);
              }
              return true;
            } catch (e) {
              dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
              return false;
            }
          }
          break;
        default:
          break;
      }
      return true;
    },
    [dispatch, navigation]
  );
};

export const useLoadAgentName = (beneficiaryDetails, agentId) => {
  const [agentName, setAgentName] = useState('');
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const deliveryOption = beneficiaryDetails?.deliveryOption;
  const countryCode = beneficiaryDetails?.countryCode;
  const currency = beneficiaryDetails?.receiverCurrency;

  useEffect(() => {
    if (
      deliveryOption !==
        Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.WALLET_TRANSFER ||
      !agentId
    ) {
      return;
    }
    const bankName = beneficiaryDetails?.moneyGram?.dynamicFields.filter(
      (obj) => Object.keys(obj).includes('BANKNAME')
    )[0]?.BANKNAME;
    if (bankName?.length > 0) {
      setAgentName(bankName);
      return;
    }

    (async function () {
      try {
        setLoading(true);
        const resAgentName = await getAgentName(
          agentId,
          countryCode,
          currency,
          deliveryOption
        );
        setAgentName(resAgentName);
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      } finally {
        setLoading(false);
      }
    })();
  }, [agentId, beneficiaryDetails]);
  return [agentName, loading];
};

export const getAgentName = async function (
  agentId,
  countryCode,
  currency,
  deliveryOption
) {
  if (agentId) {
    const responseAgent = await API.API_Calls.MoneyGram.getMoneyGramAgentId({
      countryIso3Code: countryCode,
      currencyIso3Code: currency,
      deliveryOptionCode: deliveryOption,
    });

    if (responseAgent.body?.agents?.length > 0) {
      const index = responseAgent.body?.agents?.findIndex(
        (item) => item.value === agentId
      );
      return responseAgent.body?.agents?.[index]?.label;
    }
  } else {
    return undefined;
  }
};
