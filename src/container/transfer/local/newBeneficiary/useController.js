import {useCallback, useContext, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {Util} from 'urpay/utils';
import API from 'urpay/api';
import {
  BENEFICIARY_LIST_TYPE,
  mapBeneficiaryTypeForConfirm,
} from 'src/components/IVRRemittance/constants';

export const useController = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const userMobile = useSelector(getUserMobile);
  const multiStepContext = useContext(MultiStepFlowContext);

  const state = multiStepContext?.state;
  const selectedContact = state?.selectedContact;
  const beneficiaryId = selectedContact?.beneficiaryId;
  const ivrRequestId = state?.ivrRequestId;
  const setState = multiStepContext?.setState;

  const close = useCallback(() => {
    multiStepContext?.close?.();
  }, [multiStepContext]);

  const getBeneficiaryStatus = useCallback(async () => {
    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: selectedContact.beneficiaryId,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        close();
        return;
      }
      return response.body.status;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      close();
    }
  }, [selectedContact, dispatch, close]);

  const IVRReceivedNotificationAction = useCallback(async () => {
    const beneficiaryStatus = await getBeneficiaryStatus();
    switch (beneficiaryStatus) {
      case 'MOREINFONEEDED':
        multiStepContext.refreshBeneficiaries?.();
        close();
        break;
      case 'ACTIVE':
        dispatch(SetToast(t('beneficiaries.messages.44'), 'success'));
        multiStepContext.refreshBeneficiaries?.();
        if (state?.isNewBeneficiary) {
          setState?.((prev) => ({
            ...prev,
            activeStep: 1,
            newBeneficiaryCreated: true,
          }));
        } else {
          close();
        }
        break;
      case 'UNDERREVIEW':
        dispatch(
          SetToast(t('beneficiaries.messages.underReviewMsg'), 'success')
        );
        multiStepContext.refreshBeneficiaries?.();
        close();
        break;
      case 'PENDING':
        break;
      default:
        close();
    }
  }, [getBeneficiaryStatus, close, dispatch, setState, t]);

  const confirmBeneficiary = useMemo(() => {
    if (!beneficiaryId || !selectedContact || !userMobile) {
      return undefined;
    }

    return {
      customerMobileNumber: userMobile,
      beneficiaryID: beneficiaryId,
      beneficiaryAccount: selectedContact.iban ?? '',
      beneficiaryType: mapBeneficiaryTypeForConfirm(
        BENEFICIARY_LIST_TYPE.LOCAL
      ),
      beneficiaryName: selectedContact.accountHolderName ?? '',
    };
  }, [beneficiaryId, selectedContact, userMobile]);

  const onIVRSuccess = useCallback(() => {
    IVRReceivedNotificationAction();
  }, [IVRReceivedNotificationAction]);

  const ivrStatusCallbacks = useMemo(
    () => ({
      onIVRSuccess,
      onIVRReject: close,
      onIVRError: close,
    }),
    [onIVRSuccess, close]
  );

  const countdownDurationMinutes = useMemo(
    () => Util.RemoteConfig.getIVRTimeInMins(),
    []
  );

  return {
    confirmBeneficiary,
    ivrRequestId,
    ivrStatusCallbacks,
    close,
    countdownDurationMinutes,
  };
};
