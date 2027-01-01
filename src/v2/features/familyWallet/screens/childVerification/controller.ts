import {useCallback, useMemo} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {updateFamilyMemberKYC, getErrorMessage} from '../../api/familyRequests';
import {Util} from 'urpay/utils/index';

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const {t} = useTranslation();
  const {params} = useRoute<any>();

  const familyMemberConsumerId: string = params?.familyMemberConsumerId;

  const options = useMemo(
    () => ({
       employmentStatus: (Util.Constants.EMPLOYMENT_STATUS || []).filter(
        (r: any) => r.value === 'Student',
      ),
      incomeSource: Util.Constants.BASIC_INCOME_SOURCE || [],
      incomeRange: Util.Constants.INCOME_RANGE || [],
    }),
    [],
  );
  const initialValues = useMemo(() => ({employmentStatus: 'Student'}), []);
  const onSubmit = useCallback(
    async (values: {
      employmentStatus: string;
      basicIncomeSource: string;
      incomeRange: string;
      isPoliticallyRelated: boolean;
    }) => {
      if (!familyMemberConsumerId) return;

      try {
        const response = await updateFamilyMemberKYC({
          familyMemberConsumerId,
          employmentStatus: values.employmentStatus,
          basicIncomeSource: values.basicIncomeSource,
          incomeRange: values.incomeRange,
          isPoliticallyRelated: values.isPoliticallyRelated === true,
        });

        if (response.withError) {
          dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        dispatch(
          SetToast(t('FWRevamp.LinkSuccess.Description'), 'success'),
        );
        navigation.navigate(
          PrivateRoutes.FAMILY_ROUTES.FAMILY_REQUESTS_LIST,
        );
      } catch (e: any) {
        dispatch(SetToast(getErrorMessage(e?.errorCode, e), 'danger'));
      }
    },
    [familyMemberConsumerId, dispatch, t, navigation],
  );

  return {
    onSubmit,
    options,
    initialValues,
  };
};

export default useController;
