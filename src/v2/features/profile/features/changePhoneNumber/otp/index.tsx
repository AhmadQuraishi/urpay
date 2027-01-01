import {RouteProp, useNavigation} from '@react-navigation/core';
import React, {useCallback, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  getIsChangeMobileRequireVerification,
  getPoiNumber,
  getUserConsumerFirstName,
  getUserPoiNumber,
  getUserTierDetails,
} from 'urpay/redux/redux.selectors';
import AppContext from 'urpay/utils/AppContext';
import {Util} from 'urpay/utils/index';
import {NEW_MOBILE_NUMBER} from 'urpay/utils/AppContext';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'urpay/api';

export interface IChangeMobileOtpProps {
  route: RouteProp<
    {
      params: {
        mobile: string;
      };
    },
    'params'
  >;
}
const ChangeMobileOtp: React.FC<IChangeMobileOtpProps> = ({route}) => {
  const {t} = useTranslation();
  const tierDetails = useSelector(getUserTierDetails);
  const poiNumber = useSelector(getUserPoiNumber);
  const userPoiNumber = useSelector(getPoiNumber);
  const isChangeMobileRequireVerification = useSelector(
    getIsChangeMobileRequireVerification
  );
  const consumerFirstName = useSelector(getUserConsumerFirstName);
  const navigation = useNavigation<any>();
  const {mobile} = route.params ?? {};
  const dispatch = useDispatch();

  const otpPurpose = useMemo(() => {
    return tierDetails.code === 'FAMILY'
      ? Util.Constants.OTP_GENERATION_PURPOSE
          .CONSUMER_CREATE_MOBILE_CHANGE_REQUEST
      : Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN_NEW_MOBILE;
  }, [tierDetails]);

  const changeMobile = useCallback(async () => {
    if (isChangeMobileRequireVerification === true) {
      if (tierDetails.code === 'FAMILY') {
        try {
          const response = await API.API_Calls.Family.createFamilyRequest({
            familyMemberFirstNameEn: consumerFirstName?.en,
            familyMemberFirstNameAr: consumerFirstName?.ar,
            familyRequestType: 'MOBILE_CHANGE',
            familyMemberNewMobileNumber: mobile,
          });
          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          } else {
            navigation.navigate(PrivateRoutes.CHANGE_MOBILE.Success);
          }
        } catch (e: any) {
          dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
      } else {
        try {
          const poiType = Util.Functions.getPoiType(
            poiNumber || userPoiNumber
          );
          const response =
            await API.API_Calls.UpdateMobileNumber.initiateMobileChange({
              newMobileNumber: mobile,
              poiNumber: poiNumber || userPoiNumber,
              poiType,
            } as any);

          if (response?.withError === true) {
            navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_MOBILE);
            dispatch(
              SetToast(t('LogIn&Register.urpayLogN.ErrorMsg1'), 'danger')
            );
          } else {
            if (response.body.isTahakookVerified) {
              if (response.body.verificationMethod === 'NAFATH') {
                const {nafath = {}} = response.body ?? {};
                const {transId, random} = nafath;
                navigation.navigate(
                  PrivateRoutes.DASHBOARD.PROFILE_CHANGE_MOBILE_NAFATH,
                  {
                    transId,
                    random,
                    newMobileNumber: mobile,
                  }
                );
              } else if (response.body.verificationMethod === 'ABSHER') {
                navigation.navigate(PrivateRoutes.CHANGE_MOBILE.ABSHER_ALERT);
              }
            } else {
              navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_MOBILE);
              dispatch(
                SetToast(t('LogIn&Register.urpayLogN.ErrorMsg1'), 'danger')
              );
            }
          }
        } catch (e: any) {
          navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_MOBILE);
          dispatch(SetToast(t('LogIn&Register.urpayLogN.ErrorMsg1'), 'danger'));
        }
      }
    } else {
      try {
        const poiType = Util.Functions.getPoiType(poiNumber || userPoiNumber);
        const response =
          await API.API_Calls.ConsumerMng.updateConsumerMobileTahaqoq({
            mobileNumber: mobile.substr(3),
            poiNumber: poiNumber || userPoiNumber,
            poiType,
          });
        if (response?.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(response?.errorCode), 'danger')
          );
        } else {
          navigation.navigate(PrivateRoutes.CHANGE_MOBILE.Success);
        }
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  }, [
    isChangeMobileRequireVerification,
    tierDetails.code,
    consumerFirstName,
    mobile,
    poiNumber,
    userPoiNumber,
    navigation,
    dispatch,
    t,
  ]);

  const onCompleteOTP = useCallback(
    async (body: any) => {
      await changeMobile();
    },
    [changeMobile]
  );

  const onGenerateOTP = useCallback(
    (body: any) => {
      AppContext.put(NEW_MOBILE_NUMBER, mobile);
    },
    [mobile]
  );

  return (
    <ScreenWithOTP
      data={{
        purpose: otpPurpose,
        mobile: mobile,
      }}
      mobile={mobile}
      onCompleteOTP={onCompleteOTP}
      onGenerateOTP={onGenerateOTP}
    />
  );
};

export default React.memo(ChangeMobileOtp);