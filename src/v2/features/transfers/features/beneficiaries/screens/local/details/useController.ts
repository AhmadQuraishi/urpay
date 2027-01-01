import {useCallback, useMemo, useState, useRef} from 'react';
import {
  RouteProp,
  useRoute,
  useNavigation,
  useFocusEffect,
} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {beneficiaryService} from 'src/v2/features/transfers/business';
import {useIVRAttemptEligibility} from '../../../hooks/useIVRAttemptEligibility';
import {BeneficiaryUtils} from '../../../util/functions';
import {BENEFICIARIES_TYPE} from '../../../util/constant';
import useBankImageFromCode from 'src/container/beneficiaryManagement/hooks/useBankImageFromCode';
import {ConfirmSheetRef} from 'src/v2/components/templates/sheets/confirmSheet';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import {IActionBarActionItem} from 'src/v2/components/organisms/actionBar';
import AppContext from 'urpay/utils/AppContext';
import {LOCAL_BENEFICIARY_CHANGE_EVENT} from 'src/v2/features/transfers/constants';
import {BeneficiaryScreens} from '../../../types';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import BeneficiaryContextFlow from '../../../context';

type Params = {
  beneficiaryId: string;
};

export default function useController() {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<Record<string, Params>, string>>();
  const {beneficiaryId} = route.params || ({} as Params);
  const getBankImageFromCode = useBankImageFromCode();
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const {checkIVRAttemptEligibility} = useIVRAttemptEligibility();

  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const confirmDeleteRef = useRef<ConfirmSheetRef>(null);

  const fetchDetails = useCallback(async () => {
    if (!beneficiaryId) {
      return;
    }
    setLoading(true);
    try {
      const res =  await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: beneficiaryId ?? '',
      });

      if (res?.withError) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
        navigation.goBack();
        return;
      }
      setDetails(res.body);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  }, [beneficiaryId, dispatch, navigation]);

  // Refetch details whenever the screen comes into focus (e.g., after editing)
  useFocusEffect(
    useCallback(() => {
      fetchDetails();
    }, [fetchDetails])
  );

  // Computed values
  const fullName = useMemo(() => {
    if (details?.fullName) {
      return details.fullName;
    }
    if (details?.firstName && details?.lastName) {
      return `${details.firstName} ${details.lastName}`;
    }
    return details?.nickName || 'Unknown';
  }, [details]);

  const ibanPretty = useMemo(() => {
    const iban: string = details?.iban || '';
    if (!iban) {
      return '';
    }
    const prefix = iban.slice(0, 2);
    const rest = iban.slice(2);
    return `${prefix} ${rest}`.trim();
  }, [details?.iban]);

  const prefixCode = useMemo(() => {
    return BeneficiaryUtils.GetPrefixCode(
      details?.firstName,
      details?.lastName,
      details?.fullName
    );
  }, [details]);

  const bankImage = useMemo(() => {
    return getBankImageFromCode(details?.bankCode);
  }, [details?.bankCode, getBankImageFromCode]);

  const badgeIconName = useMemo(() => {
    if (!details) {
      return '';
    }
    const item = {
      bank: {bankCode: details?.bankCode, bankName: details?.bankName},
    };
    return BeneficiaryUtils.badgeIconName(item, getBankImageFromCode);
  }, [details, getBankImageFromCode]);

  const isPending = useMemo(() => {
    return (details?.status || '')?.toUpperCase?.() === 'PENDING';
  }, [details?.status]);

  const isActive = useMemo(() => {
    return (details?.status || '')?.toUpperCase?.() === 'ACTIVE';
  }, [details?.status]);

  const handleTransfer = useCallback(() => {
    if (!details) {
      return;
    }

    const nameToUse =
      fullName ||
      details.fullName ||
      `${details.firstName || ''} ${details.lastName || ''}`.trim();

    const accountLike =
      details.accountNumber || details.partyId || details.mobile || undefined;

    // @ts-ignore
    navigation.navigate({
      name: PrivateRoutes.TRANSFERS.LOCAL_TRANSFER.LOCAL_TRANSFER,
      params: {
        beneficiaryId,
        beneficiaryName: nameToUse,
        beneficiaryAccount: accountLike,
        iban: details.iban,
        bankName: details.bankName || details?.bank?.name,
        bankCode: details.bank?.bankCode || details.bankCode,
      },
    });
  }, [navigation, beneficiaryId, details, fullName]);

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
      beneficiaryType: BENEFICIARIES_TYPE.LOCAL_BANK,
      beneficiaryDetails: details,
    });
    setLoading(false);

    if (!eligibility?.requestId) {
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
        },
      }));
    }

    multiStepFlow?.goToScreen(BeneficiaryScreens.ACTIVATE_IVR);
  }, [beneficiaryId, details, multiStepFlow, checkIVRAttemptEligibility]);

  const handleEdit = useCallback(() => {
    //@ts-ignore
    navigation.navigate(PrivateRoutes.BENEFICIARIES.EDIT, {
      beneficiaryId,
      beneficiaryDetails: details,
    });
  }, [navigation, beneficiaryId, details]);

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
        LOCAL_BENEFICIARY_CHANGE_EVENT,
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
  }, [beneficiaryId, dispatch, navigation, t]);

  const actionItems = useMemo<IActionBarActionItem[]>(() => {
    if (isPending) {
      return [
        {
          type: 'primary_default',
          label: {key: 'Activate.Button'},
          iconName: 'activatev2',
          onPress: handleActivate,
        },
        {
          type: 'secondary_default',
          label: {key: 'Edit.Button'},
          iconName: 'pen',
          onPress: handleEdit,
        },
        {
          type: BUTTON_TYPES.NEGATIVE_DARK_STATE,
          label: {key: 'Delete.Button'},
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
          label: {key: 'Transfer.Button'},
          iconName: 'transferNav',
          onPress: handleTransfer,
        },
        {
          type: 'secondary_default',
          label: {key: 'Edit.Button'},
          iconName: 'pen',
          onPress: handleEdit,
        },
        {
          type: BUTTON_TYPES.NEGATIVE_STATE,
          label: {key: 'Delete.Button'},
          iconName: 'trash',
          onPress: handleDelete,
          disabled: isDeleting,
        },
      ];
    }

    return [
      {
        type: BUTTON_TYPES.SECONDARY_DEFAULT,
        label: {key: 'Delete.Button'},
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
    ibanPretty,
    prefixCode,
    bankImage,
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
    actionItems,
  };
}
