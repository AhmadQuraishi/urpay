import {useNavigation} from '@react-navigation/core';
import { t } from 'i18next';
import moment from 'moment';
import {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { CreateAutoTopupResType, FamilyMemberType } from 'src/api/family.types';
import { AutoTopupData, AutoTopupModalContextData } from 'src/container/parentControlDashboard/autoTopup/autoTopupModal';
import { AUTO_TOPUP } from 'src/v2/features/familyWallet/routes/context/familyConstants';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import useRefreshFamilyList from 'src/v2/features/familyWallet/hooks/useRefreshFamilyList';
import { dateTimeServerFormat } from 'urpay/utils/dateUtil';

const useController = () => {
  const navigation = useNavigation<any>();
  const {
    data: {autoTopup},
    dispatch
  } = useFamilyMember();

  const handleDispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const parentMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);
  const {refreshFamilyList} = useRefreshFamilyList();


  const handleTopup = useCallback(async (data: AutoTopupData) => {
    setLoading(true);
    try {
      const response: CreateAutoTopupResType =
        await API.API_Calls.Family.createAutoTopup({
          ...data,
          headWalletNumber: userWallets[0].id,
        } as AutoTopupModalContextData);
      if (response.withError === true) {
        handleDispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }

      const {familyAutoTopupConfigCreateResponses} = response.body || {};

      if (
        familyAutoTopupConfigCreateResponses?.every(
          (item) => item.statusCode !== 'I000000'
        )
      ) {
        handleDispatch(SetToast(t('FamilyWCreatTopup.ErrorMsg3'), 'danger'));
        return;
      }

      return familyAutoTopupConfigCreateResponses;
    } catch (e: any) {
      handleDispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
      return null;
    } finally {
      setLoading(false);
    }
  }, [handleDispatch, parentMobile, autoTopup?.amount]);

  const validateOTP = useCallback(async (otp: string) => {
    setLoading(true);
    try {

      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: autoTopup?.otpDetails?.otpRef || '',
        mobileNumber: parentMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.PARENT_AUTO_TOPUP,
        params: {
          AMOUNT: `${autoTopup?.amount}`,
          DATE_TIME: autoTopup?.otpDetails?.date || '',
        },
      });
      if (response.withError === true) {
        throw response;
      }

      API.setHeaderData({otpToken: response.body.otpToken});
      const data = {
        amount: autoTopup?.amount,
        durationType: autoTopup?.durationType,
        timeSlot: autoTopup?.timeSlot,
        durationValue: autoTopup?.durationValue,
        member: autoTopup?.user as FamilyMemberType,
        otherMembers:[] as FamilyMemberType[],
      } as AutoTopupModalContextData;

      const res = await handleTopup(data);

      if(response.withError !== true){
        await refreshFamilyList();
        navigation.navigate(PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_SUCCESS);
      }


      return true;
    } catch (e: any) {
      handleDispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [handleTopup, refreshFamilyList, navigation, parentMobile, autoTopup?.amount]);


  const onRetry = useCallback(async () => {
    try {
      setLoading(true);
      const date = dateTimeServerFormat(new Date());

      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: parentMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.PARENT_AUTO_TOPUP,
        params: {
          AMOUNT: `${autoTopup?.amount}`,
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
      handleDispatch(SetToast(t('authentication.messages.16'), 'success'));
    } catch (e: any) {
      handleDispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [parentMobile, autoTopup?.amount]);

  const onSubmit = useCallback(async (code: string): Promise<boolean> => {
    await validateOTP(code);

    return true;
  }, [validateOTP]);

  // the OTP goes to the parent's own mobile — mask it the same way old code's
  // OtpVerification.js and the mokafaa OTP screen do (last 4 digits only)
  const lastFourDigit = parentMobile?.substring(parentMobile.length - 4) ?? '';

  return {
    onSubmit,
    onRetry,
    isLoading,
    lastFourDigit,
  };
};

export default useController;
