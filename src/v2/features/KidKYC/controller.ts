import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  useNavigation,
  useNavigationState,
  useRoute,
} from '@react-navigation/native';
import {
  FIELD_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {FieldAlign} from 'src/v2/components/organisms/formBuilder/types';
import {IScreenWithFormRef} from 'src/v2/components/templates/screens/screenWithForm/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useAuthController} from 'src/v2/hooks/useAuthController';
import API from 'urpay/api';
import {Util} from 'urpay/utils/index';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import {
  getUserConsumerId,
  getUserUpgradeConsumerRules,
} from 'urpay/redux/redux.selectors';
import {t} from 'i18next';
import {IKidKYCFormData} from './types';

// A kid's employment status is always "Student" and can't be edited
const KID_EMPLOYMENT_STATUS = 'Student';

export const useKidKYCController = (
  formRef?: React.RefObject<IScreenWithFormRef>
) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const navigationRoutes = useNavigationState((state) => state.routes);
  const {navigationAction, navigationProcess} = useAuthController();

  const userConsumerId = useSelector(getUserConsumerId);
  const rules = useSelector(getUserUpgradeConsumerRules) as any;

  const [isSuccess, setIsSuccess] = useState(false);
  const submittedRef = useRef(false);

  const isDormant = useMemo(
    () =>
      [
        Util.Constants.KYC_REQUIRED_REASON.DORMANT,
        Util.Constants.KYC_REQUIRED_REASON.DORMANT_UNCLAIMED,
      ].some((item) => item === rules?.kycRequiredReason),
    [rules?.kycRequiredReason]
  );

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, [dispatch]);

  const formConfig = useMemo(
    () => ({
      id: 'kidKycForm',
      sections: [
        {
          name: 'employmentData',
          fields: [
            {
              name: 'employmentStatus',
              label: t('Family.Info.Lable1'),
              type: FIELD_TYPES.SELECT,
              options: Util.Constants.EMPLOYMENT_STATUS.filter(
                (r: any) => r.value === KID_EMPLOYMENT_STATUS
              ),
              defaultValue: KID_EMPLOYMENT_STATUS,
              disabled: true,
              order: 1,
            },
            {
              name: 'basicIncomeSource',
              label: t('Family.Info.Label2'),
              modalTitle: t('Family.Info.Label2'),
              type: FIELD_TYPES.SELECT,
              options: Util.Constants.BASIC_INCOME_SOURCE,
              required: true,
              order: 2,
            },
            {
              name: 'incomeRange',
              label: t('Family.Info.Label3'),
              modalTitle: t('Family.Info.Label3'),
              type: FIELD_TYPES.SELECT,
              options: Util.Constants.INCOME_RANGE,
              required: true,
              order: 3,
            },
            // {
            //   name: 'isPoliticallyRelated',
            //   options: [{label: t('Family.Info.Toggle'), value: 'isPolitically'}],
            //   type: FIELD_TYPES.SWITCH,
            //   align: 'end' as FieldAlign,
            //   order: 4,
            // },
          ],
          order: 1,
        },
      ],
    }),
    []
  );

  const fetchData = useCallback(async (): Promise<IKidKYCFormData> => {
    const initial = {employmentStatus: KID_EMPLOYMENT_STATUS};
    try {
      const response = await API.API_Calls.ConsumerMng.getConsumerDetails({
        consumerId: userConsumerId,
        invalidateCache: false,
      });
      if (response.withError === true) {
        return initial;
      }
      const kyc = response?.body;
      return {
        incomeRange: kyc?.incomeRange,
        basicIncomeSource: kyc?.basicIncomeSource,
        employmentStatus: KID_EMPLOYMENT_STATUS,
        isPoliticallyRelated: false,
      };
    } catch (e) {
      return initial;
    }
  }, [userConsumerId]);

  const onSubmit = useCallback(
    async (values: IKidKYCFormData) => {
      try {
        const method = isDormant ? 'reactivateDormantAccount' : 'updateKYC';
        const response = await API.API_Calls.Authentication[method]({
          incomeRange: values.incomeRange || '',
          basicIncomeSource: values.basicIncomeSource || '',
          employmentStatus: KID_EMPLOYMENT_STATUS,
          consumerId: userConsumerId,
          isPoliticallyRelated: !!values.isPoliticallyRelated,
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        if (method === 'updateKYC' && route.params?.expiredIdKYC) {
          navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_BIRTH_DATE);
        } else {
          submittedRef.current = true;
          setIsSuccess(true);
        }
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    },
    [userConsumerId, isDormant, route.params?.expiredIdKYC, navigation, dispatch]
  );

  const onDonePress = useCallback(async () => {
    try {
      await navigationAction();
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  }, [navigationAction, dispatch]);

  const onBack = useCallback(() => {
    const isFromDashboard =
      navigationRoutes?.length &&
      navigationRoutes[navigationRoutes.length - 2]?.name ===
        PrivateRoutes.DASHBOARD.DASHBOARD;

    navigation.reset({
      index: 0,
      routes: isFromDashboard
        ? [{name: PrivateRoutes.DASHBOARD.DASHBOARD}]
        : [
            {name: PrivateRoutes.DASHBOARD.DASHBOARD},
            {name: PrivateRoutes.DASHBOARD.PROFILE},
          ],
    });
  }, [navigation, navigationRoutes]);

  return {
    formConfig,
    fetchData,
    onSubmit,
    onDonePress,
    onBack,
    isSuccess,
    isDone: navigationProcess,
    isDormant,
  };
};
