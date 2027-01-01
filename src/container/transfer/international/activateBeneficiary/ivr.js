import React, {useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import IVRRemittance from '../../../../components/IVRRemittance';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes as PRV_Routes} from '../../../../routes/RoutesList';
import {CONFIRM_BENEFICIARY_API_TYPE} from 'src/components/IVRRemittance/constants';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';

const resolveBeneficiaryName = (details) =>
  details?.accountHolderName ||
  details?.fullName ||
  [details?.firstName, details?.middleName, details?.lastName]
    .filter(Boolean)
    .join(' ') ||
  '';

export const IVR = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const userMobile = useSelector(getUserMobile);
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const beneficiaryId =
    multiStepContext.values?.beneficiaryDetails?.beneficiaryId;
  const beneficiaryDetails = multiStepContext.values?.beneficiaryDetails;
  const ivrRequestId = multiStepContext.values?.ivrRequestId;

  const close = useCallback(() => {
    multiStepContext?.close?.();
  }, [multiStepContext]);

  React.useEffect(() => {
    const checkBeneficiaryDetails = async () => {
      try {
        const response =
          await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
            beneficiaryId,
            invalidateCache: true,
          });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          close();
          return;
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        close();
      }
    };

    checkBeneficiaryDetails();
  }, [beneficiaryId, dispatch, close]);
  const getBeneficiaryStatus = useCallback(async () => {
    if (!beneficiaryId) {
      return;
    }

    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId,
        invalidateCache: true,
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
  }, [beneficiaryId, dispatch, close]);

  const IVRReceivedNotificationAction = useCallback(async () => {
    if (!beneficiaryId) {
      return;
    }

    const beneficiaryStatus = await getBeneficiaryStatus();
    switch (beneficiaryStatus) {
      case 'MOREINFONEEDED':
        navigation.navigate(PRV_Routes.REMITTANCE.AMLOCK_FROM, {
          beneficiaryId:
            multiStepContext.values.beneficiaryDetails.beneficiaryId,
          refreshBeneficiaries: multiStepContext?.refreshBeneficiaries,
        });
        close();
        break;
      case 'ACTIVE':
        dispatch(SetToast(t('beneficiaries.messages.44'), 'success'));
        multiStepContext.onSuccess();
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
  }, [
    beneficiaryId,
    getBeneficiaryStatus,
    multiStepContext,
    dispatch,
    t,
    close,
    navigation,
  ]);

  const confirmBeneficiary = useMemo(() => {
    if (!beneficiaryId || !beneficiaryDetails || !userMobile) {
      return undefined;
    }
    return {
      customerMobileNumber: userMobile,
      beneficiaryID: beneficiaryId,
      beneficiaryAccount: beneficiaryDetails.iban ?? '',
      beneficiaryType: beneficiaryDetails.isLocal
        ? CONFIRM_BENEFICIARY_API_TYPE.LOCAL_BENEFICIARY
        : CONFIRM_BENEFICIARY_API_TYPE.INTERNATIONAL,
      beneficiaryName: resolveBeneficiaryName(beneficiaryDetails),
    };
  }, [beneficiaryId, beneficiaryDetails, userMobile]);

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

  if (!beneficiaryId) {
    return null;
  }

  return (
    <IVRRemittance
      title={t('IVR.Transfer.Title')}
      subtitle={t('IVR.ConfirmBeneficiary.Dscription')}
      onCancel={close}
      ivrStatusCallbacks={ivrStatusCallbacks}
      confirmBeneficiary={confirmBeneficiary}
      requestId={ivrRequestId}
    />
  );
};
