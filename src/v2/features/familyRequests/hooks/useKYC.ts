import {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {updateFamilyMemberKYC as updateFamilyMemberKYCApi, getErrorMessage} from '../api';
import {FamilyRequestKYC} from '../types/kyc';

type UseKYCProps = {
  onRefreshRequest?: (
    value: boolean,
    tabChanged: boolean,
  ) => Promise<void> | void;
  selectedTabIndex?: number;
};

type UseKYCReturn = {
  submitting: boolean;
  setSubmitting: (value: boolean) => void;
  updateFamilyMemberKYC: (
    values: FamilyRequestKYC,
    familyMemberConsumerId: string,
  ) => Promise<void>;
};

export const useKYC = ({
  onRefreshRequest,
  selectedTabIndex,
}: UseKYCProps): UseKYCReturn => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const {t} = useTranslation();

  const [submitting, setSubmitting] = useState(false);

  const navigateToDashboard = useCallback(
    (tabChanged: boolean) => {
      onRefreshRequest?.(selectedTabIndex === 0, tabChanged);
      navigation.navigate(PrivateRoutes.FAMILY_REQUESTS_V2.LIST);
    },
    [navigation, onRefreshRequest, selectedTabIndex],
  );

  const updateFamilyMemberKYC = useCallback(
    async (values: FamilyRequestKYC, familyMemberConsumerId: string) => {
      try {
        setSubmitting(true);
        const response = await updateFamilyMemberKYCApi({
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
    [dispatch, t, navigateToDashboard],
  );

  return {submitting, setSubmitting, updateFamilyMemberKYC};
};
