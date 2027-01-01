import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {APIResponseType} from 'urpay/types';
import API from '../../../api';
import {
  RejectMemberMissionResType,
  SendRewardFamilyResType,
  ValidateRewardFamilyResType,
} from '../../../api/family.types';
import {useTranslation} from 'react-i18next';

const genericError = (e: unknown) => e as {errorCode: string} | string;

export const useFamilyMissionReward = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const showError = (e: unknown) => {
    const error = genericError(e);
    const isString = typeof error === 'string';
    dispatch(
      SetToast(
        API.getErrorMessage(
          isString ? '' : error.errorCode,
          isString ? error : ''
        ),
        'danger'
      )
    );
  };

  const validateFamilyMissionReward = async (
    missionId: string
  ): Promise<
    'SUCCESS' | 'ERROR' | 'INSUFFICIENT_BALANCE' | 'AMOUNT_EXCEEDING'
  > => {
    setLoading(true);
    try {
      const response = (await API.API_Calls.Family.validateFamilyRewardRequest({
        missionId,
      })) as ValidateRewardFamilyResType & APIResponseType;
      if (response.withError === true) {
        return 'ERROR';
      }
      return 'SUCCESS';
    } catch (e) {
      const err = e as {errorCode: string};
      const isInsufficientBalance = err.errorCode === 'E430025';
      const isAmountExceeding = err.errorCode === 'E430089';
      if (isAmountExceeding) {
        dispatch(SetToast(t('FW.RewarsStop.ErrorMsg'), 'danger'));
      } else if (!isInsufficientBalance) {
        showError(e);
      }
      return isAmountExceeding
        ? 'AMOUNT_EXCEEDING'
        : isInsufficientBalance
          ? 'INSUFFICIENT_BALANCE'
          : 'ERROR';
    } finally {
      setLoading(false);
    }
  };

  const sendFamilyMissionReward = async (
    missionId: string
  ): Promise<'SUCCESS' | 'ERROR'> => {
    setLoading(true);
    try {
      const response = (await API.API_Calls.Family.sendFamilyRewardRequest({
        missionId,
      })) as SendRewardFamilyResType & APIResponseType;
      if (response.withError === true) {
        return 'ERROR';
      }
      return 'SUCCESS';
    } catch (e) {
      showError(e);
      return 'ERROR';
    } finally {
      setLoading(false);
    }
  };

  const rejectFamilyMissionReward = async (
    missionId: string
  ): Promise<'SUCCESS' | 'ERROR'> => {
    setLoading(true);
    try {
      const response =
        (await API.API_Calls.Family.rejectFamilyMemberRewardRequest({
          missionId,
        })) as RejectMemberMissionResType & APIResponseType;
      if (response.withError === true) {
        return 'ERROR';
      }
      return 'SUCCESS';
    } catch (e) {
      showError(e);
      return 'ERROR';
    } finally {
      setLoading(false);
    }
  };

  return {
    rewardLoading: loading,
    validateFamilyMissionReward,
    sendFamilyMissionReward,
    rejectFamilyMissionReward,
  };
};
