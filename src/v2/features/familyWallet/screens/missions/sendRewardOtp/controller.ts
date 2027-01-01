import {useNavigation} from '@react-navigation/core';
import {useCallback, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';
import {useFamilyMissionReward} from 'src/container/family.wallet/Hooks/useFamilyMissionReward';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {dateTimeServerFormat} from 'urpay/utils/dateUtil';

const useController = () => {
  const navigation = useNavigation<any>();
  const {
    data: {missionReward},
  } = useFamilyMember();
  const reduxDispatch = useDispatch();
  const {sendFamilyMissionReward} = useFamilyMissionReward();
  const {checkFamily} = useCheckFamily();

  const missionId = missionReward?.missionId ?? '';
  const rewardAmount = missionReward?.rewardAmount ?? 0;
  const [isLoading, setIsLoading] = useState(false);

  const otpData = useMemo(() => ({
    purpose: Util.Constants.OTP_GENERATION_PURPOSE.SEND_REWARD,
    sourceWalletNumber: '',
    AMOUNT: rewardAmount.toString(),
    DATE_TIME: dateTimeServerFormat(new Date()),
  }), [rewardAmount]);

  const onCompleteOTP = useCallback(async () => {
    try {
      setIsLoading(true);
      const sendResult = await sendFamilyMissionReward(missionId);
      if (sendResult === 'SUCCESS') {
        await checkFamily();
        navigation.pop(2)
      }
    } catch (e: any) {
      reduxDispatch(
        SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'),
      );
    } finally {
      setIsLoading(false);
    }
  }, [missionId, checkFamily, navigation, reduxDispatch, sendFamilyMissionReward]);

  return {otpData, onCompleteOTP, isLoading};
};

export default useController;
