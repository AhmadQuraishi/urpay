import {useCallback, useEffect, useMemo, useState} from 'react';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {BackHandler} from 'react-native';
import moment from 'moment/moment';
import momentH from 'moment-hijri';
import {SetToast} from 'src/redux/redux.actions';
import API from 'urpay/api';
import {SetLoginProcessDataAction} from 'urpay/redux/redux.actions';
import {crashlyticsRecordError, Util} from 'urpay/utils';
import {getPoiNumber} from 'urpay/redux/redux.selectors';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import {FIREBASE_REGISTRATION_FLOW} from 'src/firebase/constant';
import {useAuthController} from 'src/v2/hooks/useAuthController';
import {PublicRoutes} from 'src/v2/routes/RoutesList';
import AppContext, {LOGIN_DOB} from 'src/util/AppContext';

interface RouteParams {
  unverifiedDateOfBirthHijri?: string;
  unverifiedDateOfBirth?: string;
  hideIcon?: boolean;
  pendingRequest?: any;
}

export const useController = () => {
  const navigation = useNavigation<any>();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const route = useRoute();
  const {navigationAction} = useAuthController();
  const loginPoiNumber = useSelector(getPoiNumber);
  const isBulkUser = useMemo(() => Util.Functions.isBulkUser(), []);

  const params = route.params as RouteParams;

  const DOB = params?.unverifiedDateOfBirthHijri
    ? momentH(params.unverifiedDateOfBirthHijri, 'iYYYY-iMM-iDD').toDate()
    : params?.unverifiedDateOfBirth
      ? new Date(params.unverifiedDateOfBirth)
      : null;

  const [date, setDate] = useState<Date | string | null>(DOB);
  const [isHijri, setIsHijri] = useState<boolean>(
    !!params?.unverifiedDateOfBirthHijri
  );
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    analyticsService
      .logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
        steps: FIREBASE_REGISTRATION_FLOW.STEPS.BIRTH_VIEW,
      })
      .then();
  }, []);

  // useFocusEffect(
  //   useCallback(() => {
  //     const onBackPress = () => {
  //       if (DOB) {
  //         return true; // Prevent back button action
  //       }
  //       return false; // Allow back button action
  //     };

  //     BackHandler.addEventListener('hardwareBackPress', onBackPress);

  //     return () =>
  //       BackHandler.removeEventListener('hardwareBackPress', onBackPress);
  //   }, [DOB])
  // );

  const dateFormatting = useCallback(
    (value: Date | string): string => {
      if (isHijri) {
        if (typeof value === 'string' && value.includes('.')) {
          const parts = value.split('.');
          const day = parts[0].padStart(2, '0');
          const month = parts[1].padStart(2, '0');
          const year = parts[2];
          return `${year}-${month}-${day}`;
        }

        const gregorianMoment = moment(value);
        const hijriMoment = momentH(gregorianMoment);
        return hijriMoment.format('iYYYY-iMM-iDD');
      } else {
        // Gregorian date
        return moment(value).format('YYYY-MM-DD');
      }
    },
    [isHijri]
  );

  const onSubmitHijri = async (): Promise<void> => {
    try {
      const formattedDate = dateFormatting(date!);

      const HijriDOB = momentH(formattedDate, 'iYYYY-iMM-iDD');

      if (!HijriDOB.isValid()) {
        dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
        return;
      }

      const gregorianDate = moment(HijriDOB.toDate());

      const validYears = moment().subtract(6, 'years');
      const validYears2 = moment().subtract(100, 'years');

      if (
        validYears.isAfter(gregorianDate) &&
        validYears2.isBefore(gregorianDate)
      ) {
        await onSubmit(formattedDate);
      } else if (!validYears.isAfter(gregorianDate)) {
        dispatch(SetToast(t('user.dateOfBirth.lessThan6'), 'danger'));
      } else {
        dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      }
    } catch (error) {
      console.error('Error in onSubmitHijri:', error);
      dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
    }
  };

  const validateDate = async (): Promise<void> => {
    if (!date) {
      dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      return;
    }

    if (isHijri) {
      await onSubmitHijri();
    } else {
      const validYears = moment().subtract(6, 'years');
      const validYears2 = moment().subtract(100, 'years');
      const dateOfBirth = moment(date);

      if (!dateOfBirth.isValid()) {
        dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      } else if (!validYears.isAfter(dateOfBirth)) {
        dispatch(SetToast(t('user.dateOfBirth.lessThan6'), 'danger'));
      } else if (!validYears2.isBefore(dateOfBirth)) {
        dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      } else {
        await onSubmit(moment(date).format('YYYY-MM-DD'));
      }
    }
  };

  const onSubmit = async (dateValue: Date | string): Promise<void> => {
    try {
      const formattedDated = moment(dateValue)
        .locale('en')
        .format('YYYY-MM-DD');
      setLoading(true);
      if (!!DOB) {
        const loginDate =
          params?.unverifiedDateOfBirth ?? params?.unverifiedDateOfBirthHijri;
        const checkDate = true;
        // const checkDate = moment(loginDate)?.diff(formattedDated, 'day') >= 1;
        const requestData =
          checkDate !== false
            ? isHijri
              ? {unverifiedDateOfBirthHijri: formattedDated}
              : {unverifiedDateOfBirth: formattedDated}
            : {};
        const response =
          await API.API_Calls.ConsumerMng.upgradeConsumerRules(requestData);
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          AppContext.put(LOGIN_DOB, {
            ...(AppContext.get(LOGIN_DOB) || {}),
            ...(isHijri
              ? {unverifiedDateOfBirthHijri: formattedDated}
              : {unverifiedDateOfBirth: formattedDated}),
          });
          if (
            response.body?.requiresParentVerification &&
            params?.pendingRequest?.status === 'REJECTED'
          ) {
            navigation.navigate(
              PublicRoutes.AUTHENTICATION.REGISTRATION_THROUGH_PARENT
            );
            return;
          }
          navigationAction(false, response);
        }
      } else {
        API.setHeaderData({
          securityToken: undefined as any,
          deviceToken: undefined as any,
          sessionId: undefined as any,
        });
        API.setNGOHeaderData({Authorization: undefined as any});
        const response = await API.API_Calls.Authentication.consumerAgeValidate(
          {
            poiType: Util.Functions.GetIDType(loginPoiNumber),
            ...(isHijri
              ? {dateOfBirthHijri: formattedDated}
              : {dateOfBirth: formattedDated}),
          }
        );
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          crashlyticsRecordError(
            response,
            FIREBASE_REGISTRATION_FLOW.STEPS.BIRTH_NEXT
          );
        } else {
          API.setHeaderData({
            xVerificationToken: response.xVerificationToken,
          });
          dispatch(
            SetLoginProcessDataAction({
              dateOfBirth: formattedDated,
              isHijri: isHijri,
            })
          );
          navigation.navigate(
            PublicRoutes.AUTHENTICATION.REGISTRATION_PASSCODE
          );
          await analyticsService.logEvent(
            FIREBASE_REGISTRATION_FLOW.REGISTRATION,
            {
              steps: FIREBASE_REGISTRATION_FLOW.STEPS.BIRTH_NEXT,
            }
          );
        }
      }

      if (isBulkUser) {
        navigation.navigate(
          PublicRoutes.AUTHENTICATION.REGISTRATION_PASSCODE
        );
      }
    } catch (e: any) {
      console.log('FIREBASE_REGISTRATION_FLOW', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      crashlyticsRecordError(e, FIREBASE_REGISTRATION_FLOW.STEPS.BIRTH_NEXT);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (params: {
    selectedDay?: number;
    startDate?: Date;
    endDate?: Date;
    startDateFormatted?: string;
    endDateFormatted?: string;
    format?: string;
  }): void => {
    if (params.startDate) {
      setDate(params.startDate);
    } else {
      setDate(new Date());
    }
  };

  const handleToggleHijri = (val: boolean): void => {
    setDate(null);
    setIsHijri(val);
  };

  const handleCancel = (): void => {
    (navigation as any).reset({
      index: 1,
      routes: [
        {
          name: PublicRoutes.AUTHENTICATION.LANDING_AUTHENTICATION,
        },
        {name: PublicRoutes.AUTHENTICATION.REGISTRATION},
      ],
    });
  };

  return {
    date,
    isHijri,
    loading,
    DOB,
    isBulkUser,
    hideIcon: !!params?.hideIcon,
    handleDateChange,
    handleToggleHijri,
    handleCancel,
    validateDate,
  };
};
