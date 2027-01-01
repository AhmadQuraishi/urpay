import {useState, useCallback, useEffect, useRef} from 'react';
import {DeviceEventEmitter} from 'react-native';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  IInternationalTransferProps,
  IInternationalTransferStates,
} from '../types';
import {useNavigation, useRoute} from '@react-navigation/core';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {Util} from 'urpay/utils';
import {BENEFICIARY_STATUS} from '../constants';
import {
  buildInitialStates,
  type InternationalTransferRouteParams,
} from '../utils/stateManagement';
import {useBeneficiaryDetails} from '../hooks/useBeneficiaryDetails';
import {INTERNATIONAL_BENEFICIARY_CHANGE_EVENT} from 'src/v2/features/transfers/constants';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {
  IApplyFeesInfoModalRef,
  ITFPRIModalRef,
  WUDeclarationPopUpRef,
} from '../components';

export const useController = (props?: IInternationalTransferProps) => {
  const {params} = useRoute();
  const dispatch = useDispatch();
  const insufficientRef = useRef<BottomSheetRef>(null);
  const applyFeesInfoModalRef = useRef<IApplyFeesInfoModalRef>(null);
  const tfpriModalRef = useRef<ITFPRIModalRef>(null);
  const wuDeclarationRef = useRef<WUDeclarationPopUpRef>(null);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const sanctionCheckModalRef = useRef<any>(null);
  // Store initial state in ref to preserve it
  const initialStatesRef = useRef<IInternationalTransferStates>(
    buildInitialStates(params as InternationalTransferRouteParams)
  );

  const [intialStates, setIntialStates] =
    useState<IInternationalTransferStates>(initialStatesRef.current);

  const setValues = useCallback(
    (values: Partial<IInternationalTransferStates>) => {
      setIntialStates((prev) => ({...prev, ...values}));
    },
    []
  );

  // Reset state to initial values, but persist country, deliveryOption, receiverCurrency
  const resetToInitialState = useCallback(() => {
    setIntialStates((current) => ({
      ...initialStatesRef.current,
      fromSAR: current.fromSAR,
      receiverCountry: current.receiverCountry,
      deliveryOption: current.deliveryOption,
      receiverCurrency: current.receiverCurrency,
    }));
  }, []);

  // Get beneficiary details using hook
  const {getBeneficiaryDetails, loading: loadingBeneficiary} =
    useBeneficiaryDetails({
      setValues,
      refreshBeneficiaries: intialStates?.refreshBeneficiaries,
    });

  useEffect(() => {
    if (
      !intialStates?.beneficiaryDetails?.beneficiaryId &&
      intialStates?.beneficiaryId
    ) {
      getBeneficiaryDetails(intialStates.beneficiaryId);
    }
  }, [
    intialStates?.beneficiaryDetails?.beneficiaryId,
    intialStates?.beneficiaryId,
    getBeneficiaryDetails,
  ]);

  useEffect(() => {
    if (intialStates?.beneficiaryDetails?.isSanction === true) {
      sanctionCheckModalRef.current?.open();
    }
  }, [intialStates?.beneficiaryDetails?.isSanction,sanctionCheckModalRef]);

  // Re-fetch beneficiary details when edited from missing fields or MTO edit flows
  useEffect(() => {
    const subscription = DeviceEventEmitter.addListener(
      INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
      (payload) => {
        const updatedBeneficiaryId =
          typeof payload === 'string'
            ? payload
            : payload?.beneficiaryId || payload?.beneficiary?.beneficiaryId;
        const previousBeneficiaryId =
          typeof payload === 'object' ? payload?.previousBeneficiaryId : undefined;
        const currentBeneficiaryId = intialStates?.beneficiaryId;
        const shouldRefreshCurrentBeneficiary =
          !!currentBeneficiaryId &&
          [currentBeneficiaryId, previousBeneficiaryId, updatedBeneficiaryId].includes(
            currentBeneficiaryId,
          );
        const beneficiaryIdToRefresh = shouldRefreshCurrentBeneficiary
          ? updatedBeneficiaryId || currentBeneficiaryId
          : undefined;

        if (beneficiaryIdToRefresh) {
          initialStatesRef.current = {
            ...initialStatesRef.current,
            beneficiaryId: beneficiaryIdToRefresh,
            beneficiaryDetails: undefined,
          };
          setValues({beneficiaryId: beneficiaryIdToRefresh});
          getBeneficiaryDetails(beneficiaryIdToRefresh);
        }
      },
    );
    return () => {
      subscription.remove();
    };
  }, [intialStates?.beneficiaryId, getBeneficiaryDetails, setValues]);

  // Helper functions
  const closeModal = useCallback(() => {
    navigation.navigate(
      PrivateRoutes.DASHBOARD.SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY as never
    );

    navigation.goBack();
  }, [intialStates?.refreshBeneficiaries, navigation]);

  const openApplyFeesInfo = useCallback(() => {
    applyFeesInfoModalRef.current?.open();
  }, []);

  const openInfo = useCallback(
    (data: {message?: string} | unknown) => {
      if (data && typeof data === 'object' && 'message' in data) {
        dispatch(SetToast(String(data.message), 'warning'));
      }
    },
    [dispatch]
  );

  const openRemainingBalanceModal = useCallback(() => {
    insufficientRef.current?.open?.();
  }, [insufficientRef]);


  const openTFPRIModal = useCallback(() => {
    tfpriModalRef.current?.open();
  }, []);

  const onAddMoney = useCallback(() => {
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
  }, []);

  const isBlockedOrUnderReview = [
    BENEFICIARY_STATUS.BLOCKED,
    BENEFICIARY_STATUS.UNDER_REVIEW,
  ].includes(
    (intialStates?.beneficiaryDetails?.status as BENEFICIARY_STATUS) || ''
  );

  const retryCheck = useCallback(() => {
    if (intialStates?.beneficiaryId) {
      getBeneficiaryDetails(intialStates.beneficiaryId);
    }
  }, [intialStates?.beneficiaryId, getBeneficiaryDetails]);

  // Add openWUDeclaration method to context so it can be called from anywhere

  const openWUDeclaration = useCallback(() => {
    wuDeclarationRef.current?.open?.();
  }, [wuDeclarationRef]);

  return {
    ...intialStates,
    loading: loadingBeneficiary || loading,
    setLoading,
    isBlockedOrUnderReview,
    retryCheck,
    closeModal,
    openApplyFeesInfo,
    openInfo,
    openTFPRIModal,
    getBeneficiaryDetails,
    setValues,
    resetToInitialState,
    openRemainingBalanceModal,
    insufficientRef,
    onAddMoney,
    applyFeesInfoModalRef,
    tfpriModalRef,
    wuDeclarationRef,
    openWUDeclaration,
    beneficiaryId: intialStates?.beneficiaryId,
    sanctionCheckModalRef,
  };
};
