import {useNavigation} from '@react-navigation/core';
import {useCallback, useMemo, useState} from 'react';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import languageUtil from 'urpay/utils/languageUtil';
import {frequencyMap, timeSlotMap} from '../scheduleAutoTopup/controller';
import {Util} from 'urpay/utils/index';
import API from 'urpay/api';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {AUTO_TOPUP} from 'src/v2/features/familyWallet/routes/context/familyConstants';
import { dateTimeServerFormat } from 'urpay/utils/dateUtil';

const useController = () => {
  const navigation = useNavigation<any>();
  const [isLoading, setLoading] = useState(false);
  const handleDispatch = useDispatch();
  const {
    data: {autoTopup},
    dispatch,
  } = useFamilyMember();
  const name = languageUtil.translate({
    ar:
      autoTopup?.user?.nameAr.firstName +
      '' +
      autoTopup?.user?.nameAr.familyName,
    en:
      autoTopup?.user?.nameEn.firstName +
      '' +
      autoTopup?.user?.nameEn.familyName,
  });
  const kidMobile = autoTopup?.user?.mobileNumber;
  const parentMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);

  const amount = autoTopup?.amount;

  // the old flow validated the schedule before spending an OTP on it — catches
  // an invalid config (e.g. a kid with no active wallet) up front instead of
  // only surfacing it after createAutoTopup runs post-OTP
  const validateSchedule = async (): Promise<boolean> => {
    if (!autoTopup?.user) return false;
    try {
      const response = await API.API_Calls.Family.validateAutoTopup({
        member: autoTopup.user,
        otherMembers: [],
        amount,
        durationType: autoTopup?.durationType,
        durationValue: autoTopup?.durationValue,
        timeSlot: autoTopup?.timeSlot,
        headWalletNumber: userWallets[0].id,
      } as any);
      if (response.withError === true) {
        handleDispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return false;
      }
      return true;
    } catch (e: any) {
      handleDispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return false;
    }
  };

  const generateOTP = async () => {
    try {
      setLoading(true);
      const date = dateTimeServerFormat(new Date());

      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: parentMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.PARENT_AUTO_TOPUP,
        params: {
          AMOUNT: `${amount}`,
          DATE_TIME: date,
        },
      });
      if (response.withError === true) {
        throw response;
      }
      const {OTPReference, OTPToken} = response?.body!;

      API.setHeaderData({otpToken: OTPToken});

      dispatch({
        type: AUTO_TOPUP,
        payload: {
          otpDetails: {
            date: date,
            otpRef: OTPReference,
            otpToken: OTPToken,
          },
        },
      });

      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_OTP);
    } catch (e: any) {
      handleDispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  const moveToValidation = async () => {
    setLoading(true);
    const isValid = await validateSchedule();
    setLoading(false);
    if (!isValid) return;
    await generateOTP();
  };

  const moveToBase = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.SCHEDULE_AUTO_TOPUP);
  }, [navigation]);

  const key = Object.keys(timeSlotMap).find(
    (k) => timeSlotMap[k] === autoTopup?.timeSlot
  );
  const keyNumber = Number(key) - 1 || 0;
  const dayKey = Number(frequencyMap[autoTopup?.durationType!]) - 1 || 0;

  const topupDetailsList = useMemo(() => {
    return [
      {
        id: 'frequency',
        title: {key: 'FamilyW.Edit.Label2'},
        button: {
          id: 'Days',
          iconName: 'pen',
          onPress: moveToBase,
          label: Util.Constants.AUTO_TOPUP_FREQUENCY[dayKey].label,
        },
      },
      {
        id: 'time',
        title: {key: 'FamilyW.Edit.Label3'},
        button: {
          id: 'Months',
          iconName: 'pen',
          onPress: moveToBase,
          label: Util.Constants.AUTO_TOPUP_TIME[keyNumber]?.label,
        },
      },
    ] as ICellViewProps[];
  }, [key, dayKey, moveToBase]);

  return {
    moveToValidation,
    isLoading,
    topupDetailsList,
    kidMobile,
    name,
    amount,
  };
};

export default useController;
