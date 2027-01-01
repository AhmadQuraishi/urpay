/**
 * Controller for Wallet Selection Screen
 *
 * Fetches available wallets from remote config, applies search filtering,
 * and handles wallet selection.
 */

import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {useRoute} from '@react-navigation/core';
import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import languageUtil from 'urpay/utils/languageUtil';
import remoteConfigUtil from 'urpay/utils/remoteConfig';
import { mtoFactory } from 'src/v2/features/transfers/business';
import {
  DeliveryOption,
} from 'src/v2/features/transfers/business/constants';
import { IWallet } from '../../../../types';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useNavigation } from '@react-navigation/core';
import { TransferJourneyMode } from 'src/v2/features/transfers/features/internationalTransfer/types';
import { BeneficiaryScreens } from '../../../../types';

export type { IWallet };

/**
 * Normalize a wallet from remote config, mapping deliveryOptionCode to a
 * resolved deliveryOption (wallet transfers default to DIRECT_TO_ACCT).
 */
const normalizeWallet = (wallet: IWallet): IWallet => ({
  ...wallet,
  deliveryOption:
    wallet.deliveryOption ||
    wallet.deliveryOptionCode ||
    DeliveryOption.DIRECT_TO_ACCT,
});

/**
 * Determine whether a wallet matches the given (lowercased) search term.
 */
const matchesSearch = (wallet: IWallet, searchTerm: string): boolean => {
  const walletName = (
    languageUtil.translate({
      ar: wallet.walletDisplayNameAr,
      en: wallet.walletDisplayNameEn,
    }) ||
    wallet.walletName ||
    ''
  ).toLowerCase();

  const countryName = (
    languageUtil.GetCountryValue(
      wallet.countryIso3Code,
      wallet.countryIso3Code
    ) ||
    wallet.countryIso3Code ||
    ''
  ).toLowerCase();

  return walletName.includes(searchTerm) || countryName.includes(searchTerm);
};

export const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute();
  const openBeneficiaryListAfterSelect =
    (route.params as {openBeneficiaryListAfterSelect?: boolean} | undefined)
      ?.openBeneficiaryListAfterSelect === true;

  // Fetch (and search-filter) wallets for ScreenWithListView
  const fetchData = useCallback(
    async (request?: ListViewRequest): Promise<ListViewResponse<IWallet>> => {
      const wallets = (
        (remoteConfigUtil.getGlobalWalletsConfig() as IWallet[]) || []
      ).map(normalizeWallet);

      const searchTerm = request?.search?.trim().toLowerCase();
      const data = searchTerm
        ? wallets.filter((wallet) => matchesSearch(wallet, searchTerm))
        : wallets;

      // Static, fully-loaded list (client-side search only). Returning
      // `pagination: undefined` disables the list-view load-more path, which
      // would otherwise re-trigger loading in a loop and never settle.
      return {
        data,
        pagination: undefined,
      };
    },
    []
  );

  // Handle wallet selection
  const handleSelectWallet = useCallback(
    (wallet: IWallet) => {
      if (!wallet || !wallet.walletName || !wallet.countryIso3Code) {
        console.warn('Invalid wallet selected:', wallet);
        return;
      }

      // Normalize MTO ID from wallet's mtoType/mtoCode
      const mtoId = mtoFactory.normalizeMtoId(
        wallet.mtoType || wallet.mtoCode || ''
      );

      if (!mtoId) {
        console.warn('Failed to normalize MTO ID for wallet:', wallet);
        dispatch(SetToast(API.getErrorMessage('INVALID_MTO'), 'danger'));
        return;
      }

      const deliveryOption =
        wallet.deliveryOption ||
        wallet.deliveryOptionCode ||
        DeliveryOption.DIRECT_TO_ACCT;

      if (openBeneficiaryListAfterSelect) {
        navigation.navigate(PrivateRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
          journeyMode: TransferJourneyMode.GLOBAL_WALLET,
          globalWallet: wallet,
          receiverCountry: {countryCode: wallet.countryIso3Code},
          receiverCurrency: {currencyIso3Code: wallet.currencyIso3Code},
          deliveryOption,
          selectedMtoId: mtoId,
          walletName:
            wallet.walletDisplayNameEn ||
            wallet.walletDisplayNameAr ||
            wallet.walletName,
        });
        return;
      }

      navigation.navigate(BeneficiaryScreens.INTERNATIONAL_ADD, {
        isGlobalWalletFlow: true,
        startAtDetails: true,
        globalWallet: wallet,
      });
    },
    [dispatch, navigation, openBeneficiaryListAfterSelect]
  );

  return {
    handleSelectWallet,
    fetchData,
  };
};

export default useController;
