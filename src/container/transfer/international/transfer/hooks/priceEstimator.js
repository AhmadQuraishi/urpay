import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Util} from 'src/util';
import {getUserWallets} from 'src/redux/redux.selectors';
import {handleError} from 'src/util/errorHandler';
import {useNavigation} from '@react-navigation/core';

export const usePriceEstimate = (state, mto) => {
  const [refreshEstimate, setRefreshEstimate] = useState(true);
  const [failed, setFailed] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [transferDetails, setTransferDetails] = useState({
    moreInfoNeeded: false,
    transferOption: '',
    exchangeRate: 0,
    fees: 0,
    vat: 0,
    sarAmount: 0.0,
    foreignAmountIncludeFees: 0.0,
    foreignAmount: 0.0,
    sarAmountIncludeFees: 0.0,
  });
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const userWallets = useSelector(getUserWallets);

  const reFresh = useCallback(() => {
    setRefreshEstimate(true);
  }, []);

  const getWUTransactionRequestType = () => {
    switch (state?.deliveryOption) {
      case 'WILL_CALL':
        return Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER;
      case 'BANK_DEPOSIT':
        return Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT;
      case 'DIRECT_TO_ACCT':
        return Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER;
    }
  };

  useEffect(() => {
    if (!refreshEstimate) {
      return;
    }
    (async function () {
      try {
        let response;
        switch (mto) {
          case Util.Constants.TRANSFER_OPTIONS.RIA:
            response = await API.API_Calls.Ria.estimatePrice({
              receiveCountry: state?.country,
              deliveryOption: state?.deliveryOption,
              receiveCurrency: state?.currency,
              sendAmount: state.fromSAR ? state.amount : undefined,
              receiveAmount: state.fromSAR ? undefined : state.amount,
              promoCode: '',
            });
            setTransferDetails({
              transferOption: mto,
              sarAmount: response.body.sendAmounts.totalAmountToCollect || 0.0,
              sarAmountIncludeFees: response.body.sendAmounts.sendAmount || 0.0,
              foreignAmount:
                response.body.receiveAmounts.totalReceiveAmount || 0.0,
              foreignAmountIncludeFees:
                response.body.receiveAmounts.totalReceiveAmountIncludeFees ||
                0.0,
              exchangeRate: response.body.validExchangeRate + '',
              fees: response.body.sendAmounts.totalSendFees,
              vat: response.body.vat,
              deliveryOption: state.deliveryOption,
              foreignCurrency: response.body.receiveAmounts.payoutCurrency,
            });
            break;
          case Util.Constants.TRANSFER_OPTIONS.MONEYGRAM:
            response = await API.API_Calls.MoneyGram.estimatePriceV2({
              receiveCountry: state.country,
              deliveryOption: state.deliveryOption,
              receiveCurrency: state.currency,
              sendAmount: state.fromSAR ? state.amount : undefined,
              receiveAmount: state.fromSAR ? undefined : state.amount,
              promoCode: '',
            });
            setTransferDetails({
              transferOption: mto,
              sarAmount: response.body.sendAmounts.totalAmountToCollect || 0.0,
              sarAmountIncludeFees: response.body.sendAmounts.sendAmount || 0.0,
              foreignAmount:
                response.body.receiveAmounts.totalReceiveAmount || 0.0,
              foreignAmountIncludeFees:
                response.body.receiveAmounts.totalReceiveAmountIncludeFees ||
                0.0,
              exchangeRate: response.body.validExchangeRate + '',
              fees: response.body.sendAmounts.totalSendFees,
              vat: response.body.vat,
              deliveryOption: state.deliveryOption,
              foreignCurrency: response.body.receiveAmounts.payoutCurrency,
            });
            break;
          case Util.Constants.TRANSFER_OPTIONS.H2H:
            response = await API.API_Calls.TahweelAlrajhi.getH2HPriceEstimate({
              targetCountry: state?.country,
              targetCurrency: state?.currency,
              sourceAmount: state.fromSAR ? Number(state.amount) : undefined,
              targetAmount: state.fromSAR ? undefined : Number(state.amount),
              transactionRequestType:
                state?.deliveryOption ===
                Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
                  ? Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH
                  : state?.deliveryOption ===
                      Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                        .WALLET_TRANSFER
                    ? Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_WALLET_TRANSFER
                    : Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT,
              walletNumber: userWallets?.[0].id,
            });
            setTransferDetails({
              transferOption: mto,
              sarAmount: response.body.totalDebitAmount.value || 0.0,
              sarAmountIncludeFees: response.body.debitAmount?.value || 0.0,
              foreignAmount: response.body.foreignCurrencyAmount || 0.0,
              foreignAmountIncludeFees:
                response.body.foreignCurrencyAmountIncludeFees || 0.0,
              exchangeRate: response.body.fxRate + '',
              fees: response.body?.fees[0]?.feeAmount?.value || 0,
              vat: response.body?.fees[0]?.vatAmount?.value || 0,
              deliveryOption: state.deliveryOption,
              foreignCurrency: response.body.foreignCurrency,
            });
            break;
          case Util.Constants.TRANSFER_OPTIONS.TRANSFAST:
            response = await API.API_Calls.Transfast.getTransFastPriceEstimate({
              receiveCountry: state?.country,
              deliveryOption: state?.deliveryOption,
              receiveCurrency: state?.currency,
              sendAmount: state.fromSAR ? state.amount : undefined,
              receiveAmount: state.fromSAR ? undefined : state.amount,
              promoCode: '',
            });
            setTransferDetails({
              transferOption: mto,
              sarAmount: response.body.sendAmounts.totalAmountToCollect || 0.0,
              sarAmountIncludeFees: response.body.sendAmounts.sendAmount || 0.0,
              foreignAmount:
                response.body.receiveAmounts.totalReceiveAmount || 0.0,
              foreignAmountIncludeFees:
                response.body.receiveAmounts.totalReceiveAmountIncludeFees ||
                0.0,
              exchangeRate: response.body.validExchangeRate + '',
              fees: response.body.sendAmounts.totalSendFees,
              vat: response.body.vat,
              deliveryOption: state.deliveryOption,
              foreignCurrency: response.body.receiveAmounts.payoutCurrency,
            });
            break;
          case Util.Constants.TRANSFER_OPTIONS.WU:
            response = await API.API_Calls.WesternUnion.estimatePrice({
              receiveCountry: state?.country,
              deliveryOption: state?.deliveryOption,
              receiveCurrency: state?.currency,
              sendAmount: state.fromSAR ? state.amount : undefined,
              receiveAmount: state.fromSAR ? undefined : state.amount,
              promoCode: '',
              transactionRequestType: getWUTransactionRequestType(),
              sourceWalletNumber: userWallets?.[0].id,
              ...(state.beneficiaryDetails?.beneficiaryId && {
                beneficiaryId: state.beneficiaryDetails.beneficiaryId,
              }),
            });
            setTransferDetails({
              transferOption: mto,
              sarAmount: response.body.sendAmounts.totalAmountToCollect || 0.0,
              sarAmountIncludeFees: response.body.sendAmounts.sendAmount || 0.0,
              foreignAmount:
                response.body.receiveAmounts.totalReceiveAmount || 0.0,
              foreignAmountIncludeFees:
                response.body.receiveAmounts.totalReceiveAmountIncludeFees ||
                0.0,
              exchangeRate: response.body.estimatedExchangeRate + '',
              fees: response.body.sendAmounts.totalSendFees,
              vat: response.body.vat,
              deliveryOption: state.deliveryOption,
              foreignCurrency: response.body.receiveAmounts.payoutCurrency,
            });
            break;
        }

        if (response.withError === true) {
          setFailed(true);
          if (response.errorCode) {
            handleError(response, dispatch, navigation);
          } else {
            dispatch(SetToast(t('beneficiaries.messages.MTOFail'), 'danger'));
          }
        }
      } catch (e) {
        setFailed(true);
        if (e.errorCode) {
          handleError(e, dispatch, navigation);
        } else {
          dispatch(SetToast(t('beneficiaries.messages.MTOFail'), 'danger'));
        }
      } finally {
        setLoading(false);
        setRefreshEstimate(false);
      }
    })();
  }, [dispatch, mto, refreshEstimate, state, t, userWallets]);

  const icon = useMemo(() => {
    if (mto === 'MoneyGram') {
      return 'MoneyGram';
    } else if (mto === 'H2H') {
      return 'H2H';
    } else if (mto === 'Transfast') {
      return 'transfast';
    } else if (mto === 'RIA') {
      return 'ria';
    } else if (mto === Util.Constants.TRANSFER_OPTIONS.WU) {
      return 'WU';
    }
  }, [mto]);

  const iconSlider = useMemo(() => {
    if (mto === 'MoneyGram') {
      return 'MoneyGram';
    } else if (mto === 'H2H') {
      return 'H2H';
    } else if (mto === 'Transfast') {
      return 'transfast';
    } else if (mto === 'RIA') {
      return 'ria';
    } else if (mto === Util.Constants.TRANSFER_OPTIONS.WU) {
      return 'WUHeaderLogoSlider';
    }
  }, [mto]);

  return {transferDetails, failed, loading, reFresh, icon, iconSlider};
};
