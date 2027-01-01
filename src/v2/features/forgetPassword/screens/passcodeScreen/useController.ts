import {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps/useMultiStepFlow';
import {ForgetPasswordContext} from '../../context';
import {ForgetPasswordScreens} from '../../types';
import {Util} from 'urpay/utils';
import {SetLoginProcessDataAction, SetToast} from 'urpay/redux/redux.actions';
import API from 'urpay/api';

export const usePasscodeController = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const multiStepFlow = useMultiStepFlow(ForgetPasswordContext);

  // Local state
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = useCallback(
    async (passcode: string) => {
      try {
        setSubmitting(true);
        if (Util.Functions.PasscodeValidation(passcode) === false) {
          dispatch(SetToast(t('authentication.messages.21'), 'warning'));
          return;
        }
        dispatch(SetLoginProcessDataAction({passcode: passcode}));
        multiStepFlow?.goToScreen(ForgetPasswordScreens.CONFIRM_PASSCODE);
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [dispatch, t, multiStepFlow]
  );

  const onCancel = useCallback(() => {
    dispatch(SetLoginProcessDataAction({}));
    multiStepFlow?.states?.onCancel?.();
  }, [dispatch, multiStepFlow]);

  return {
    onSubmit,
    onCancel,
    submitting,
  };
};
