/**
 * Controller for International Add Beneficiary Flow
 *
 * Manages state and navigation for the entire beneficiary creation flow.
 */

import {useCallback, useMemo, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import BeneficiaryContextFlow from '../../../context';
import {BeneficiaryScreens, IBeneficiaryState} from '../../../types';
import type {IWallet} from '../../../types';
import {DeliveryOption, TransferJourney} from 'src/v2/features/transfers/business/constants';

const INITIAL_BENEFICIARY_STATE: IBeneficiaryState = {
  beneficiaryData: {},
  country: undefined,
  deliveryOption: undefined,
  currency: undefined,
  relationship: undefined,
  globalWallet: undefined,
  selectedGlobalWallet: undefined,
  journeyType: undefined,
  refreshVersion: 0,
};

export const useController = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const rawParams = route.params as {
    screen?: string;
    params?: {
      isGlobalWalletFlow?: boolean;
      startAtDetails?: boolean;
      openBeneficiaryListAfterSelect?: boolean;
      globalWallet?: IWallet;
    };
  } | undefined;
  const routeParams = (rawParams?.params ?? rawParams) as {
    isGlobalWalletFlow?: boolean;
    startAtDetails?: boolean;
    openBeneficiaryListAfterSelect?: boolean;
    globalWallet?: IWallet;
  } | undefined;
  const isGlobalWalletFlow = routeParams?.isGlobalWalletFlow === true;
  const startAtDetails = routeParams?.startAtDetails === true;
  const globalWallet = routeParams?.globalWallet;
  const walletDeliveryOption =
    globalWallet?.deliveryOption || globalWallet?.deliveryOptionCode || DeliveryOption.DIRECT_TO_ACCT;

  // Initialize state with useState to enable setState
  const [flowState, setFlowState] = useState<IBeneficiaryState>(() => ({
    ...INITIAL_BENEFICIARY_STATE,
    journeyType: globalWallet
      ? TransferJourney.GLOBAL_WALLET_ADD_BENEFICIARY
      : undefined,
    globalWallet,
    selectedGlobalWallet: globalWallet?.walletName,
    country: globalWallet?.countryIso3Code
      ? {countryCode: globalWallet.countryIso3Code}
      : undefined,
    currency: globalWallet?.currencyIso3Code
      ? {currencyIso3Code: globalWallet.currencyIso3Code}
      : undefined,
    deliveryOption: walletDeliveryOption,
  }));

  // Handle success callback
  const handleSuccess = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  // Handle cancel callback
  const handleCancel = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  // Create context value with setState function
  const contextValue = useMemo<IBeneficiaryState>(() => {
    return {
      ...flowState,
      setState: setFlowState,

      onSuccess: handleSuccess,
      onCancel: handleCancel,
    };
  }, [flowState, handleSuccess, handleCancel]);

  return {
    contextValue,
    initialScreen: startAtDetails
      ? BeneficiaryScreens.INTERNATIONAL_ADD_DETAILS
      : isGlobalWalletFlow
      ? BeneficiaryScreens.INTERNATIONAL_ADD_GLOBAL_WALLET
      : BeneficiaryScreens.INTERNATIONAL_ADD_COUNTRY,
  };
};

export default useController;
