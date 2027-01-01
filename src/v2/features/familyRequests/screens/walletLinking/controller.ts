import {useCallback, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {updateFamilyMemberKYC, getErrorMessage} from '../../api';
import {FamilyRequestDetail} from '../../api/types';
import {FamilyRequestKYC} from '../../types/kyc';
import {WalletLinkingSharedState} from './context';

const useController = (): WalletLinkingSharedState => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const {t} = useTranslation();
  const route = useRoute<any>();

  const {item, onRefreshRequest, selectedTabIndex} = route.params || {};

  const [requestDetail] = useState<FamilyRequestDetail | null>(item ?? null);
  const [submitting, setSubmitting] = useState(false);
  const [familyMemberConsumerId, setFamilyMemberConsumerId] = useState('');

  const prevStep = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_REQUESTS_V2.LIST);
  }, [navigation]);

  const navigateToDashboard = useCallback(
    (tabChanged: boolean) => {
      onRefreshRequest?.(selectedTabIndex === 0, tabChanged);
      navigation.navigate(PrivateRoutes.FAMILY_REQUESTS_V2.LIST);
    },
    [navigation, onRefreshRequest, selectedTabIndex],
  );

  const onUpdateFamilyMemberKYC = useCallback(
    async (values: FamilyRequestKYC) => {
      try {
        setSubmitting(true);
        const response = await updateFamilyMemberKYC({
          employmentStatus: values.employmentStatus,
          basicIncomeSource: values.basicIncomeSource,
          incomeRange: values.incomeRange,
          familyMemberConsumerId,
          isPoliticallyRelated: values.isPoliticallyRelated === 'true',
        });
        if (response.withError === true) {
          dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        dispatch(SetToast(t('FWRevamp.LinkSuccess.Description'), 'success'));
        navigateToDashboard(true);
      } catch (err: any) {
        dispatch(SetToast(getErrorMessage(err?.errorCode), 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [dispatch, t, familyMemberConsumerId, navigateToDashboard],
  );

  return useMemo(
    () => ({
      requestDetail,
      familyMemberConsumerId,
      setFamilyMemberConsumerId,
      onRefreshRequest,
      selectedTabIndex,
      submitting,
      onUpdateFamilyMemberKYC,
      navigateToDashboard,
      prevStep,
    }),
    [
      requestDetail,
      familyMemberConsumerId,
      onRefreshRequest,
      selectedTabIndex,
      submitting,
      onUpdateFamilyMemberKYC,
      navigateToDashboard,
      prevStep,
    ],
  );
};

export default useController;
