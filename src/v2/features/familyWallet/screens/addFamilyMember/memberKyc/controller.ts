import { useCallback, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { Util } from 'urpay/utils/index';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import { UpdateProspectFamilyKycReqType } from 'src/api/family.types';
import { getFamilyDependentProspects } from 'urpay/redux/redux.selectors';
import { useFamilyMember } from '../../../routes/context/familyMemberContext';
import { useCheckFamily } from 'src/hooks/useCheckFamily';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import {t} from 'i18next';
const last9 = (n?: string) => (n ?? '').replace(/\D/g, '').slice(-9);

// Match by mobile number, otherwise fall back to the newest prospect (just created)
const findChild = (prospects: any[] = [], mobile: string) =>
  prospects.find((p) => last9(p.mobileNumber) === last9(mobile)) ??
  [...prospects].sort(
    (a, b) => Date.parse(b.creationDateAndTime) - Date.parse(a.creationDateAndTime),
  )[0];

const useController = () => {
  const [submitting, setSubmitting] = useState(false);
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const { data: contextData, resetData } = useFamilyMember();
  const { checkFamily } = useCheckFamily();
  const familyDependentProspects = useSelector(getFamilyDependentProspects);
  const childMobile = contextData?.newAccount?.number ?? '';

  const options = useMemo(
    () => ({
      status: Util.Constants.EMPLOYMENT_STATUS.filter(
        (r: any) => r.value === 'Student',
      ),
      incomeRange: Util.Constants.INCOME_RANGE,
      incomeSource: Util.Constants.BASIC_INCOME_SOURCE,
    }),
    [],
  );


  const initialValues = useMemo(
    () => ({status: options.status[0]?.value ?? 'Student'}),
    [options.status],
  );

  const onSubmit = useCallback(
    async (values: any) => {
      try {
        // Redux may be stale; fall back to a fresh inquiry
        const child =
          findChild(familyDependentProspects, childMobile) ??
          findChild(
            (await API.API_Calls.Family.familyProfileDetailsInquiry({}))
              ?.dependentProspects,
            childMobile,
          );

        if (!child?.prospectId) {
          dispatch(
            SetToast(t('FW.Dependent.ErrorMsg'), 'danger'),
          );
          return;
        }

        const data: UpdateProspectFamilyKycReqType = {
          dependentProspectId: child.prospectId,
          employmentStatus: values.status,
          incomeSource: values.incomeSource,
          incomeRange: values.incomeRange,
          isPoliticallyRelated: false ,
        };

        setSubmitting(true);
        const response =
          await API.API_Calls.Family.updateProspectFamilyKyc(data);
        if ((response as any)?.withError === true) {
          dispatch(
            SetToast(
              API.getErrorMessage((response as any)?.errorCode),
              'danger',
            ),
          );
          return;
        }

        // Refetch family data after KYC update
        await checkFamily();
        resetData();
        navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
      } catch (err: any) {
        dispatch(SetToast(API.getErrorMessage(err?.errorCode), 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [
      childMobile,
      familyDependentProspects,
      dispatch,
      navigation,
      checkFamily,
      resetData,
    ],
  );

  return {
    options,
    initialValues,
    onSubmit,
    submitting,
  };
};

export default useController;