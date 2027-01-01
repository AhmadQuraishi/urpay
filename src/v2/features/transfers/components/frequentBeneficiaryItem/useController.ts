import { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import useBankImageFromCode from 'src/container/beneficiaryManagement/hooks/useBankImageFromCode';
import { BeneficiaryUtils } from '../../features/beneficiaries/util/functions';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { t } from 'i18next';
import { Util } from 'urpay/utils/index';
import { TransferJourneyMode } from '../../features/internationalTransfer/types';
import {
  BENEFICIARIES_TYPE,
  TBeneficiary,
} from '../../features/beneficiaries/util/constant';
import {
  getGlobalWalletDefaultMtoCode,
} from '../../utils/globalWallet';

interface UseControllerProps {
  item: any;
  activeFilter?: TBeneficiary;
}

const useController = ({ item, activeFilter }: UseControllerProps) => {
  const navigation = useNavigation();
  const getBankImageFromCode = useBankImageFromCode();

  const fullName = useMemo(
    () => item.accountHolderName || item.fullNameEn || item.nickName,
    [item]
  );

  const badgeIconName = useMemo(() => {
    if (item.isUrpay || item.isURPay) {
      return 'UrpayBadge';
    }

    const beneficiaryItem = {
      bank: {
        bankCode: item.bankCode || item.bank?.bankCode,
        bankName: item.bankName || item.bank?.name,
      },
    };

    return BeneficiaryUtils.badgeIconName(
      beneficiaryItem,
      getBankImageFromCode
    );
  }, [item, getBankImageFromCode]);


  
  const subtitle = useMemo(() => {
    switch (activeFilter) {
      case BENEFICIARIES_TYPE.CONTACT:
        return item.mobile;
      case BENEFICIARIES_TYPE.LOCAL_BANK:
        return item?.iban;
      default:
        return `${t(
          Util.Functions.getDeliveryOptionLabel(
            item.deliveryOption as string
          ) as string
        )} | ${item.receiverCurrency}`;
    }
  }, [activeFilter, item]);

  const handlePress = useCallback(async () => {
    const beneficiaryId = item.beneficiaryId || item.id;

    // Handle based on active filter (tab type)
    if (activeFilter === BENEFICIARIES_TYPE.LOCAL_BANK) {
      const nameToUse =
        fullName ||
        item.fullName ||
        `${item.firstName || ''} ${item.lastName || ''}`.trim();

      const accountLike =
        item.accountNumber || item.partyId || item.mobile || undefined;

      // @ts-ignore
      navigation.navigate({
        name: PrivateRoutes.TRANSFERS.LOCAL_TRANSFER.LOCAL_TRANSFER,
        params: {
          beneficiaryId,
          beneficiaryName: nameToUse,
          beneficiaryAccount: accountLike,
          iban: item.iban,
          bankName: item.bankName || item?.bank?.name,
          bankCode: item.bank?.bankCode || item.bankCode,
        },
      });
      return;
    }

    // Handle International filter
    if (activeFilter === BENEFICIARIES_TYPE.INTERNATIONAL) {
      // @ts-ignore
      navigation.navigate(PrivateRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
        beneficiaryId,
        journeyMode: TransferJourneyMode.TRANSFER,
      });
      return;
    }

    // Handle Contact filter (URPay users)
    if (activeFilter === BENEFICIARIES_TYPE.CONTACT) {
      const isURPay = Boolean(item.isURPay || item.isUrpay);
      const beneficiaryName =
        item.fullName ||
        fullName ||
        item.fullNameEn ||
        item.fullNameAr ||
        `${item.firstName || ''} ${item.lastName || ''}`.trim();

      // @ts-ignore
      navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER, {
        screen: PrivateRoutes.TRANSFERS.W2W_TRANSFER.AMOUNT,
        params: {
          contact: {
            ...item,
            fullName: beneficiaryName,
            isURPay,
            isUrpay: isURPay,
          },
          mobile: item.mobile,
          beneficiaryName,
        },
      });
      return;
    }

    // Handle Wallet International filter
    if (activeFilter === BENEFICIARIES_TYPE.GLOBAL_WALLET) {
      let selectedMtoId: string | undefined;

      try {
        const countryCode = item.countryCode;
        const hasGlobalWallet = item.globalWalletMto

        if (hasGlobalWallet) {
          selectedMtoId = await getGlobalWalletDefaultMtoCode(countryCode);
        }
      } catch (e) {
        console.error(e);
      }

      // @ts-ignore
      navigation.navigate(PrivateRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
        beneficiaryId,
        journeyMode: TransferJourneyMode.GLOBAL_WALLET,
        selectedMtoId,
      });

      return;
    }
  }, [item, fullName, navigation, activeFilter]);

  return {
    fullName,
    badgeIconName,
    subtitle,
    handlePress,
  };
};

export default useController;
