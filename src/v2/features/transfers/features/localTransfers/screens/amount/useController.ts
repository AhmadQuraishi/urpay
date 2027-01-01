import * as React from 'react';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/core';
import {useSelector} from 'react-redux';
import _ from 'lodash';
import {Util} from 'urpay/utils/index';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {getUserAllowedTransactionRequestTypes} from 'urpay/redux/redux.selectors';

export type AmountSharedParams = {
  bankName?: string;
  iban?: string;
  beneficiaryName?: string;
  beneficiaryAccount?: string;
  transferFees?: number;
  vatRate?: number;
};

export const useController = () => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<Record<string, AmountSharedParams>, string>>();
  const amountSuggestions = Util.RemoteConfig.getGeneralConfig();
  const allowedTransactionRequestTypes = useSelector(
    getUserAllowedTransactionRequestTypes
  );

  const sharedParams = React.useMemo(
    () => (route.params || {}) as AmountSharedParams,
    [route.params]
  );

  const transactionRequestTypeId = React.useMemo(() => {
    const sarieTier = _.find(allowedTransactionRequestTypes, {
      transactionRequestTypeCode:
        Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
    });
    const ipsTier = _.find(allowedTransactionRequestTypes, {
      transactionRequestTypeCode:
        Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_IPS,
    });

    //determine which transfer type has the bigger max limit
    const ipsMaxLimit = ipsTier?.maxTransactionAmountLimit ?? 0;
    const sarieMaxLimit = sarieTier?.maxTransactionAmountLimit ?? 0;
    const isIpsLimitBigger = ipsMaxLimit > sarieMaxLimit;
    const transferTier = isIpsLimitBigger ? ipsTier : sarieTier;

    return transferTier?.transactionRequestTypeId;
  }, [allowedTransactionRequestTypes]);

  const handleSubmit = React.useCallback(
    (amount: number) => {
      // @ts-ignore
      navigation.navigate(PRV_Routes.TRANSFERS.LOCAL_TRANSFER.PURPOSE, {
        ...sharedParams,
        amount,
      });
    },
    [navigation, sharedParams]
  );

  return {
    handleSubmit,
    suggestedAmounts: amountSuggestions?.topupSuggestions,
    transactionRequestTypeId,
  };
};

export default useController;
