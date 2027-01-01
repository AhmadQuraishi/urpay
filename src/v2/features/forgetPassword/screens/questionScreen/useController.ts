import {useCallback, useState, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps/useMultiStepFlow';
import {ForgetPasswordContext} from '../../context';
import {ForgetPasswordScreens} from '../../types';
import API from 'urpay/api';
import {SetToast, SetLoginProcessDataAction} from 'urpay/redux/redux.actions';
import {getMobile, getPoiNumber} from 'src/redux/redux.selectors';
import AppContext, {LOGIN_DATA} from 'urpay/utils/AppContext';
import moment from 'moment';

const DATE_FORMATS = {
  GREGORIAN: {
    INPUT: 'DD.MM.YYYY',
    OUTPUT: 'YYYY-MM-DD',
  },
  HIJRI: {
    INPUT: 'DD.MM.YYYY',
    OUTPUT: 'YYYY-MM-DD',
  },
};

const ERROR_CODES = {
  INVALID_DATE: 'E430019',
};

type ReturnValues = {
  DATE_OF_BIRTH?: string;
  DATE_OF_BIRTH_HIJRI?: string;
};

export const useQuestionController = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const multiStepFlow = useMultiStepFlow(ForgetPasswordContext);

  // Redux selectors
  const loginMobile = useSelector(getMobile);
  const loginPoiNumber = useSelector(getPoiNumber);

  // Local state
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dateInHijri, setDateInHijri] = useState(false);
  const [date, setDate] = useState<string | null>(null);

  const getUserCredentials = useCallback(() => {
    const contextData = AppContext.get(LOGIN_DATA, true) || {};
    return {
      mobile: contextData.mobile || loginMobile,
      poiNumber: contextData.poiNum || loginPoiNumber,
    };
  }, [loginMobile, loginPoiNumber]);

  const formatDateForSubmission = useCallback(
    (dateValue: string | null, isHijri: boolean): ReturnValues => {
      if (!dateValue) return {};

      if (isHijri) {
        return {
          DATE_OF_BIRTH_HIJRI: moment(dateValue, DATE_FORMATS.HIJRI.INPUT)
            .locale('en')
            .format(DATE_FORMATS.HIJRI.OUTPUT),
        };
      }

      return {
        DATE_OF_BIRTH: moment(dateValue, DATE_FORMATS.GREGORIAN.INPUT)
          .locale('en')
          .format(DATE_FORMATS.GREGORIAN.OUTPUT),
      };
    },
    []
  );

  const handlePasswordResetAuthorization = useCallback(
    async (validationFields: ReturnValues) => {
      const {mobile, poiNumber} = getUserCredentials();

      try {
        const response =
          await API.API_Calls.Authentication.passwordResetAuthorization({
            mobileNumber: mobile,
            poiNumber: poiNumber,
            validationFields,
          });

        if (response.withError === true) {
          if (response.errorCode === ERROR_CODES.INVALID_DATE) {
            setError(t('authentication.messages.17'));
            dispatch(SetToast(t('authentication.messages.17'), 'warning'));
          } else {
            const errorMessage = API.getErrorMessage(response.errorCode);
            // setError(errorMessage);
            dispatch(SetToast(errorMessage, 'danger'));
          }
          return false;
        }

        if (response.body.status === 'Denied') {
          setError(t('API ERROR'));
          dispatch(SetToast(t('API ERROR'), 'warning'));
          return false;
        }

        API.setHeaderData({otpToken: response.body.OTPToken});
        return true;
      } catch (e: any) {
        const errorMessage = API.getErrorMessage(e.errorCode, e);
        // setError(errorMessage);
        dispatch(SetToast(errorMessage, 'danger'));
        return false;
      }
    },
    [getUserCredentials, dispatch, t]
  );

  const onSubmit = useCallback(
    async (data: {dateOfBirth: string; isHijri?: boolean}) => {
      try {
        setSubmitting(true);
        setError(null);

        const validationFields = formatDateForSubmission(
          data.dateOfBirth,
          data.isHijri || false
        );
        const success =
          await handlePasswordResetAuthorization(validationFields);

        if (success) {
          dispatch(
            SetLoginProcessDataAction({
              ...validationFields,
              mobile: getUserCredentials().mobile,
              poiNumber: getUserCredentials().poiNumber,
            })
          );
          multiStepFlow?.goToScreen(ForgetPasswordScreens.PASSCODE);
        }
      } catch (e: any) {
        const errorMessage = API.getErrorMessage(e.errorCode, e);
        // setError(errorMessage);
        dispatch(SetToast(errorMessage, 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [
      formatDateForSubmission,
      handlePasswordResetAuthorization,
      dispatch,
      multiStepFlow,
    ]
  );

  const handleDateChange = useCallback(
    (params: {
      selectedDay?: number;
      startDate?: Date;
      endDate?: Date;
      startDateFormatted?: string;
      endDateFormatted?: string;
      format?: string;
    }) => {
      const {startDate} = params;
      setDate(startDate as any);
    },
    []
  );

  const handleSubmit = useCallback(() => {
    if (date) {
      onSubmit({dateOfBirth: date, isHijri: dateInHijri});
    }
  }, [date, dateInHijri, onSubmit]);

  return {
    submitting,
    dateInHijri,
    setDateInHijri,
    date,
    setDate,
    handleDateChange,
    handleSubmit,
  };
};
