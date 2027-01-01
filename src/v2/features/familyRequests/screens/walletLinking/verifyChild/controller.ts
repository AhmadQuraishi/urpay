import {useCallback, useContext, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {SetToast} from 'urpay/redux/redux.actions';
import {dateFormatter} from 'urpay/utils/dateUtil';
import {updateFamilyRequest, getErrorMessage} from '../../../api';
import {username} from '../../../utils/requestName';
import {WalletLinkingFlowContext} from '../context';

const useController = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const ctx = useContext(WalletLinkingFlowContext);

  const requestDetail = ctx?.states?.requestDetail ?? null;
  const setFamilyMemberConsumerId = ctx?.states?.setFamilyMemberConsumerId;
  const navigateToDashboard = ctx?.states?.navigateToDashboard;

  const [submitting, setSubmitting] = useState(false);

  const name = username(requestDetail);
  const mobileNumber = requestDetail?.mobileNumber;

  const onVerifyDateOfBirth = useCallback(
    async (values: {dateOfBirth?: string}) => {
      if (!values.dateOfBirth || !requestDetail?.id) return;
      const formattedDate = dateFormatter(values.dateOfBirth, false);
      try {
        setSubmitting(true);
        const response = await updateFamilyRequest({
          familyMemberDateOfBirth: formattedDate,
          familyRequestId: requestDetail.id,
          action: 'APPROVE',
        });
        if (response.withError === true) {
          if (
            response.errorCode === 'E430234' ||
            response.errorCode === 'E430205'
          ) {
            dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
            navigateToDashboard?.(true);
            return;
          }
          dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        setFamilyMemberConsumerId?.(response?.familyMemberConsumerId ?? '');
        ctx?.goToNext?.();
      } catch (e: any) {
        if (
          e?.errorCode &&
          (e.errorCode.startsWith('E6') ||
            e.errorCode === 'E700040' ||
            e.errorCode === 'E700001')
        ) {
          dispatch(SetToast(t('FWRevamp.RequestReject.Description'), 'danger'));
          navigateToDashboard?.(false);
        } else {
          dispatch(SetToast(getErrorMessage(e?.errorCode), 'danger'));
        }
      } finally {
        setSubmitting(false);
      }
    },
    [
      requestDetail?.id,
      dispatch,
      t,
      setFamilyMemberConsumerId,
      navigateToDashboard,
      ctx,
    ],
  );

  return {
    name,
    mobileNumber,
    submitting,
    onVerifyDateOfBirth,
  };
};

export default useController;
