import {useNavigation, useRoute, RouteProp} from '@react-navigation/core';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {Util} from 'urpay/utils';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useBeneficiariesTransfer} from '../../hooks/useBeneficiariesTransfer';
import {useMusand} from '../../hooks/useMusand';
import {
  BENEFICIARIES_TYPE,
  TBeneficiary,
} from '../../features/beneficiaries/util/constant';
import {useContactList} from '../../hooks/useContactList';
import {IBeneficiaryController} from '../../features/beneficiaries/screens/allBeneficiaries/useController';
import {TransferActionCardProps} from '../../components/transferActionCard';
import { useSelector } from 'react-redux';
import { getUserIsAddressFilled } from 'urpay/redux/redux.selectors/UserDetails/userAddress.selector';
import { showModal } from 'src/v2/features/dashboard/utils/util';
import { DASHBOARD_MODAL_NAME } from 'src/v2/features/dashboard/constants';

export type TransferAction = TransferActionCardProps;

export default function useController(
  refreshVersion?: number,
  searchValue?: string
) {
  type TransfersDashboardRouteParams = {
    TransfersDashboard: {initialChip?: TBeneficiary; refreshKey?: number};
  };

  const navigation = useNavigation();


  const [selectedChip, setSelectedChip] = useState<TBeneficiary>(
    BENEFICIARIES_TYPE.CONTACT
  );
  const isAddressFilled = useSelector(getUserIsAddressFilled);

  // useEffect(() => {
  //   if (route?.params?.initialChip) {
  //     setSelectedChip(route.params.initialChip);
  //   }
  // }, [route?.params?.initialChip, route?.params?.refreshKey]);

  const musandManager = useMusand(selectedChip === BENEFICIARIES_TYPE.MUSAND);
  const contactManager = useContactList({
    refreshVersion,
    searchValue,
  });
  const beneficiaryManager = useBeneficiariesTransfer({
    refreshVersion,
    filterPending: true,
    states: ['ACTIVE'],
    selectedChip,
  });

  const activeManager = useMemo((): IBeneficiaryController => {
    switch (selectedChip) {
      case BENEFICIARIES_TYPE.MUSAND:
        return musandManager;
      case BENEFICIARIES_TYPE.CONTACT:
        return contactManager;
      default:
        return beneficiaryManager;
    }
  }, [selectedChip, musandManager, contactManager, beneficiaryManager]);

  const chipsList: IChoiceChipProps<any>[] = useMemo(
    () => [
      {
        label: {key: 'Wallet.Tab'},
        payload: BENEFICIARIES_TYPE.CONTACT,
        selectedIcon: {iconName: 'urpay-logo-white'},
        unSelectedIcon: {iconName: 'urpay-logo'},
      },
      {
        label: {key: 'LocalBank.Tab'},
        payload: BENEFICIARIES_TYPE.LOCAL_BANK,
        selectedIcon: {iconName: 'bank-icon-white'},
        unSelectedIcon: {iconName: 'bank-icon'},
      },
      {
        label: {key: 'International.Tab'},
        payload: BENEFICIARIES_TYPE.INTERNATIONAL,
        selectedIcon: {iconName: 'World'},
        unSelectedIcon: {iconName: 'World-banck'},
      },
      {
        label: {key: 'WalletInternational.Tab'},
        payload: BENEFICIARIES_TYPE.GLOBAL_WALLET,
        selectedIcon: {iconName: 'RevampInternationalWallet'},
        unSelectedIcon: {iconName: 'RevampInternationalWallet'},
      },
      {
        label: {key: 'musand.musand'},
        payload: BENEFICIARIES_TYPE.MUSAND,
        selectedIcon: {iconName: 'cashHand_revamp'},
        unSelectedIcon: {iconName: 'cashHand_revamp'},
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.MUSAND,
      },
    ],
    [],
  );

  const initialIndex = useMemo(
    () => chipsList.findIndex((chip) => chip.payload === selectedChip),
    [selectedChip, chipsList]
  );

  const handleChipPress = useCallback((payload: any) => {
    if ([BENEFICIARIES_TYPE.INTERNATIONAL, BENEFICIARIES_TYPE.GLOBAL_WALLET]?.includes(payload) && isAddressFilled === false) {
      showModal(DASHBOARD_MODAL_NAME.NATIONAL_ADDRESS);
      return true;
    }
    setSelectedChip(payload);
    return;
  }, [isAddressFilled]);

  const navigateToBeneficiaries = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.BENEFICIARIES.ALL, {
      initialFilter: selectedChip,
    });
  }, [navigation, selectedChip]);

  return {
    ...activeManager,
    selectedChip,
    chipsList,
    initialIndex,
    handleChipPress,
    navigateToBeneficiaries,
    hasContactPermission: contactManager.hasContactPermission,
  };
}
