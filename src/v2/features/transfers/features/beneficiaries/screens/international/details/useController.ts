import {
  RouteProp,
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { DeviceEventEmitter } from 'react-native';
import { useTranslation } from 'react-i18next';

import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import { IActionBarActionItem } from 'src/v2/components/organisms/actionBar';
import { useMultiStepFlow } from 'src/v2/components/templates/screens/screenWithMultiSteps';
import { ConfirmSheetRef } from 'src/v2/components/templates/sheets/confirmSheet';
import { INTERNATIONAL_BENEFICIARY_CHANGE_EVENT } from 'src/v2/features/transfers/constants';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import API from 'urpay/api';
import {
  beneficiaryService,
  transferService,
} from 'src/v2/features/transfers/business';
import { SetToast } from 'urpay/redux/redux.actions';
import { Util } from 'urpay/utils';
import AppContext from 'urpay/utils/AppContext';
import BeneficiaryContextFlow from '../../../context';
import { BeneficiaryScreens } from '../../../types';
import { BeneficiaryUtils } from '../../../util/functions';
import { BENEFICIARIES_TYPE } from '../../../util/constant';
import { useIVRAttemptEligibility } from '../../../hooks/useIVRAttemptEligibility';
import { TransferJourneyMode } from '../../../../internationalTransfer/types';
import { getGlobalWalletDefaultMtoCode } from '../../../../../utils/globalWallet';
import {useAvailableMTOs} from 'src/v2/features/transfers/hooks/useAvailableMTOs';

type Params = {
  beneficiaryId: string;
  journeyMode?: TransferJourneyMode;
};

export default function useController() {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<Record<string, Params>, string>>();
  const { beneficiaryId: routeBeneficiaryId, journeyMode: routeJourneyMode } =
    route.params || ({} as Params);
  const isGlobalWallet = routeJourneyMode === TransferJourneyMode.GLOBAL_WALLET;
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const isFocused = useIsFocused();
  const {checkIVRAttemptEligibility} = useIVRAttemptEligibility();

  const [loading, setLoading] = useState(false);
  const [details, setDetails] = useState<any>(null);
  const beneficiaryId = details?.beneficiaryId || routeBeneficiaryId;
  const [isDeleting, setIsDeleting] = useState(false);
  const [supportedMTOs, setSupportedMTOs] = useState<string[]>([]);
  const [loadingMTOs, setLoadingMTOs] = useState(false);

  const confirmDeleteRef = useRef<ConfirmSheetRef>(null);


  const fetchSupportedMTOs = useCallback(async (beneficiaryDetails: any) => {
    if (!beneficiaryDetails) {
      return;
    }
    setLoadingMTOs(true);
    try {
      const response = await transferService.getSupportedMTOs({
        countryCode: beneficiaryDetails.countryCode,
        currency: beneficiaryDetails.receiverCurrency,
        deliveryOption:
          beneficiaryDetails.deliveryOption ||
          beneficiaryDetails.hostToHost?.deliveryOption,
        journeyType: Util.Constants.TRANSFER_JOURNEY.TRANSFER,
        bankCode: beneficiaryDetails?.hostToHost?.bank?.bankCode,
      });
      if (response?.withError) {
        return;
      }
      setSupportedMTOs(response.body?.mtos || []);
    } catch (e: any) {
    } finally {
      setLoadingMTOs(false);
    }
  }, []);

  const fetchDetails = useCallback(async (overrideBeneficiaryId?: string) => {
    const beneficiaryIdToFetch = overrideBeneficiaryId || beneficiaryId;

    if (!beneficiaryIdToFetch) {
      return;
    }
    setLoading(true);
    try {
      const res = await beneficiaryService.getBeneficiaryDetails(
        beneficiaryIdToFetch,
        true
      );
      if (res?.withError) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
        navigation.goBack();
        return;
      }
      setDetails(res.body);
      // Fetch supported MTOs after getting beneficiary details
      if (res.body) {
        await fetchSupportedMTOs(res.body);
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  }, [beneficiaryId, dispatch, fetchSupportedMTOs, navigation]);


  useEffect(() => {
      if (beneficiaryId && details?.beneficiaryId != beneficiaryId) {
        fetchDetails();
      }
  }, [beneficiaryId, fetchDetails,details]);

  // Re-fetch when beneficiary is edited from MTO details or other flows
  // Only re-fetch immediately if this screen is currently focused
  useEffect(() => {
    const subscription = DeviceEventEmitter.addListener(
      INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
      (payload) => {
        const updatedBeneficiaryId =
          typeof payload === 'string'
            ? payload
            : payload?.beneficiaryId || payload?.beneficiary?.beneficiaryId;
        if (
          updatedBeneficiaryId &&
          updatedBeneficiaryId !== beneficiaryId
        ) {
          fetchDetails(updatedBeneficiaryId);
        }
      },
    );
    return () => {
      subscription.remove();
    };
  }, [beneficiaryId, fetchDetails, isFocused]);

  const fullName = useMemo(() => {
    if (details?.fullName) {
      return details.fullName;
    }
    if (details?.firstName && details?.lastName) {
      return `${details.firstName} ${details.lastName}`;
    }
    return details?.nickName || 'Unknown';
  }, [details]);

  const allowedDeliveryOption = useMemo(
    () => details?.deliveryOption || details?.hostToHost?.deliveryOption,
    [details]
  );

  const mtoOptions = useAvailableMTOs(
    supportedMTOs,
    details,
    allowedDeliveryOption
  );

  const getMtoIconName = useCallback(
    (mto: string) => BeneficiaryUtils.getMtoIconName(mto),
    []
  );

  const badgeIconName = useMemo(() => {
    if (!details) {
      return '';
    }
    const item = {
      bank: { bankCode: details?.bankCode, bankName: details?.bankName },
    };
    return BeneficiaryUtils.badgeIconName(item, BeneficiaryUtils.getBankImageFromCode);
  }, [details]);

  const isPending = useMemo(() => {
    return (details?.status || '')?.toUpperCase?.() === 'PENDING';
  }, [details?.status]);

  const isActive = useMemo(() => {
    return (details?.status || '')?.toUpperCase?.() === 'ACTIVE';
  }, [details?.status]);

  const statusColor = useMemo(
    () => BeneficiaryUtils.getStatusColor(details?.status),
    [details?.status]
  );

  const statusTranslationKey = useMemo(() => {
    const STATUS_KEYS: Record<string, string> = {
      PENDING: 'Pending.Status',
      ACTIVE: 'Active.Status',
      INACTIVE: 'Inactive.Status',
      BLOCKED: 'Blocked.Status',
      UNDERREVIEW: 'UnderReview.Status',
      REPLACED: 'REPLACED.Status',
    };
    return (
      STATUS_KEYS[details?.status] ??
      `${Util.Functions.capitalizeFirstChar(details?.status || '')}.Status`
    );
  }, [details?.status]);

  const handleTransfer = useCallback(async () => {
    if (!details) {
      return;
    }

    const nameToUse =
      fullName ||
      details.fullName ||
      `${details.firstName || ''} ${details.lastName || ''}`.trim();

    const accountLike =
      details.accountNumber || details.partyId || details.mobile || undefined;

    const journeyMode = isGlobalWallet
      ? TransferJourneyMode.GLOBAL_WALLET
      : TransferJourneyMode.TRANSFER;
    const selectedMtoId = isGlobalWallet
      ? await getGlobalWalletDefaultMtoCode(details.countryCode)
      : undefined;

    // @ts-ignore
    navigation.navigate({
      name: PrivateRoutes.REMITTANCE.INTERNATIONAL_TRANSFER,
      params: {
        beneficiaryId,
        beneficiaryName: nameToUse,
        beneficiaryAccount: accountLike,
        iban: details.iban,
        bankName: details.bankName || details?.bank?.name,
        bankCode: details.bank?.bankCode || details.bankCode,
        journeyMode,
        selectedMtoId,
      },
    });
  }, [navigation, beneficiaryId, details, fullName, isGlobalWallet]);

  const handleMtoPress = useCallback(
    async (mto: string) => {
      if (!details) {
        return;
      }
      try {
        navigation.navigate(BeneficiaryScreens.INTERNATIONAL_MTO_DETAILS, {
          mto,
          beneficiaryDetails: details,
        });
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      }
    },
    [details, navigation, dispatch, fetchDetails]
  );

  const handleActivate = useCallback(async () => {
    if (!beneficiaryId || !details) {
      return;
    }

    const fallbackFullName =
      details.fullName ||
      (details.firstName && details.lastName
        ? `${details.firstName} ${details.lastName}`
        : undefined) ||
      details.accountHolderName ||
      details.nickName ||
      '';

    setLoading(true);
    const eligibility = await checkIVRAttemptEligibility({
      beneficiaryId,
      beneficiaryType: BENEFICIARIES_TYPE.INTERNATIONAL,
      beneficiaryDetails: details,
      passthroughErrorCodes: ['E200917'],
    });
    setLoading(false);

    if (!eligibility) {
      return;
    }

    if (multiStepFlow?.states?.setState) {
      multiStepFlow.states.setState((prev) => ({
        ...prev,
        beneficiaryId,
        bulkId: details.bulkId || prev.bulkId,
        requestId: eligibility.requestId,
        beneficiaryData: {
          ...(prev.beneficiaryData || {}),
          fullName: fallbackFullName.trim(),
          nickname: details.nickName || details.nickname || '',
          iban: details.iban || '',
          bankName: details.bankName || details?.bank?.name || '',
          journeyMode: routeJourneyMode,
        },
      }));
    }

    multiStepFlow?.goToScreen(BeneficiaryScreens.INTERNATIONAL_ACTIVATE_IVR);
  }, [beneficiaryId, details, multiStepFlow, checkIVRAttemptEligibility, routeJourneyMode]);

  const handleEdit = useCallback(() => {
    navigation.navigate(BeneficiaryScreens.INTERNATIONAL_EDIT, {
      beneficiaryId,
      beneficiaryDetails: details,
    });
  }, [navigation, beneficiaryId, details, fetchDetails]);

  const handleDelete = useCallback(() => {
    confirmDeleteRef.current?.open();
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!beneficiaryId) {
      return;
    }

    setIsDeleting(true);
    try {
      const res = await beneficiaryService.deleteBeneficiary({
        id: beneficiaryId,
      });

      if (res?.withError) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
        return;
      }
      AppContext.put(
        INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
        beneficiaryId,
        false,
        true
      );

      dispatch(SetToast(t('beneficiaries.messages.29'), 'success'));
      navigation.goBack();
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      setIsDeleting(false);
    }
  }, [beneficiaryId, dispatch, navigation]);

  const actionItems = useMemo<IActionBarActionItem[]>(() => {
    if (isPending) {
      return [
        {
          type: 'primary_default',
          label: { key: 'Verify.Button' },
          iconName: 'trianglewarning#revamp',
          onPress: handleActivate,
        },
        {
          type: BUTTON_TYPES.NEGATIVE_DARK_STATE,
          label: { key: 'Delete.Button' },
          iconName: 'trash',
          onPress: handleDelete,
          disabled: isDeleting,
        },
      ];
    }

    if (isActive) {
      return [
        {
          type: 'primary_default',
          label: { key: 'Transfer.Button' },
          iconName: 'transferNav',
          onPress: handleTransfer,
        },
        {
          type: 'secondary_default',
          label: { key: 'Edit.Button' },
          iconName: 'pen',
          onPress: handleEdit,
        },
        {
          type: BUTTON_TYPES.NEGATIVE_STATE,
          label: { key: 'Delete.Button' },
          iconName: 'trash',
          onPress: handleDelete,
          disabled: isDeleting,
        },
      ];
    }

    return [
      {
        type: BUTTON_TYPES.SECONDARY_DEFAULT,
        label: { key: 'Delete.Button' },
        iconName: 'trash',
        onPress: handleDelete,
        disabled: isDeleting,
      },
    ];
  }, [
    isPending,
    isActive,
    isDeleting,
    handleActivate,
    handleTransfer,
    handleEdit,
    handleDelete,
  ]);

  return {
    loading,
    details,
    fullName,
    badgeIconName,
    isDeleting,
    confirmDeleteRef,
    handleTransfer,
    handleActivate,
    handleEdit,
    handleDelete,
    confirmDelete,
    isPending,
    isActive,
    statusColor,
    statusTranslationKey,
    actionItems,
    supportedMTOs,
    loadingMTOs,
    mtoOptions,
    handleMtoPress,
    getMtoIconName,
  };
}
