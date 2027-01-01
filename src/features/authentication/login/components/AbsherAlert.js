import getTestId from 'src/util/getTestId';
import React, { useCallback, useState } from 'react';
import { Platform, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PageContainer from '../../../../components/PageContainer';
import IconsV2 from '../../../../components/IconsV2';
import TextV2 from '../../../../components/TextV2';
import ButtonV2 from '../../../../components/ButtonV2';
import { useDispatch, useSelector } from 'react-redux';
import { StackActions, useNavigation } from '@react-navigation/core';
import API from 'urpay/api';
import { SetToast, LOGIN_STATUS } from 'src/redux/redux.actions';
import { PrivateRoutes, PublicRoutes } from 'src/routes/RoutesList';
import { useTranslation } from 'react-i18next';

import { SetLoginProcessDataAction } from 'src/redux/redux.actions';
import {
  getLoginStatus,
  getMobile,
  getPoiNumber,
} from 'src/redux/redux.selectors';
import { AppHeader } from 'src/components/AppHeaderV2';
import { useTheme } from 'src/Theme/useTheme';

const AbsherAlert = (props) => {
  const { AppStylesV2 } = useTheme();
  const [loading, setLoading] = useState(false);

  const dispatch: any = useDispatch();
  const navigation = useNavigation();
  const loginMobile = useSelector(getMobile);
  const loginPoiNumber = useSelector(getPoiNumber);
  const LoginStatus = useSelector(getLoginStatus);
  const { t } = useTranslation();

  const initiateRequest = async () => {
    try {
      setLoading(true);
      const consumerId: string = loginPoiNumber;
      const response =
        await API.API_Calls.Authentication.initiateAbsherChangeMobile({
          consumerId: consumerId,
          newMobile: loginMobile,
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(
          SetLoginProcessDataAction({
            absherOTPRef: response.body.otpReference,
            isTahakookVerified: response.body.isTahakookVerified,
          })
        );

        API.setHeaderData({
          otpToken: response.body.otpToken,
          xVerificationToken: response.body.xVerificationToken,
        });
        setLoading(false);
        if (LoginStatus === LOGIN_STATUS.DEVICE_LOGGED_IN) {
          navigation.push(
            PublicRoutes.AUTHENTICATION
              .LOGIN_CHANGE_MOBILE_ABSHER_VERIFICATION_OTP
          );
        } else if (LoginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
          navigation.push(
            PrivateRoutes.DASHBOARD.Login_ChangeMobile_AbsherVerification_OTP
          );
        } else {
          navigation.push(
            PublicRoutes.AUTHENTICATION
              .LOGIN_CHANGE_MOBILE_ABSHER_VERIFICATION_OTP
          );
        }
      }
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'), e);
    }
  };

  const handleBack = useCallback(() => {
    navigation.dispatch(StackActions.popToTop());
  }, [navigation]);

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.34917d79-cfbb-4f15-a269-27576dd14e0d')}
      style={{ flex: 1, backgroundColor: AppStylesV2.background_default }}
    >
      <PageContainer
        {...getTestId('PageContainer.e1bec09f-57ff-4213-a751-3a0ed8ad6f02')}
        bgColor={'transparent'}
        withBottomPadding={false}
        style={{
          justifyContent: 'space-between',
          paddingBottom: Platform.OS == 'ios' ? 10 : 29,
        }}
        withPadding={true}
      >
        <AppHeader disableSafeArea 
          statusBarStyle="dark-content"
          headerText=""
          rightIcon={[{ icon: 'Cancel', action: handleBack }]}
        />
        <View
          {...getTestId('View.055ba4bc-ebc5-446e-820b-640938517583')}
          style={{ flex: 0.7 }}
        >
          <IconsV2
            {...getTestId('IconsV2.a1ee721a-a95a-47e4-ab07-1a32ff2bfa78')}
            name={'SecurityUser'}
            width={180}
            height={180}
            // fill={AppStylesV2.content_inverted}
            style={{ alignSelf: 'center', width: 200, height: 200 }}
          />
          <TextV2
            {...getTestId('TextV2.1afa17bd-852c-482b-bba8-fe866408d722')}
            size={25}
            style={{ marginVertical: AppStylesV2.page_padding }}
            align={'center'}
            weight={'bold'}
            color={AppStylesV2.content_heading}
          >
            {t('Login.AbsherAlert.Title')}
          </TextV2>
          <TextV2
            {...getTestId('TextV2.65ca0498-1b00-43af-bf32-ea6460c4712c')}
            size={16}
            align={'center'}
            color={AppStylesV2.content_paragraph}
          >
            {t('Login.AbsherAlert.Description')}
          </TextV2>
        </View>
        <View {...getTestId('View.cf99441f-8644-432b-b3b5-3f5e41a0c76f')}>
          <ButtonV2
            {...getTestId('ButtonV2.a606b5a4-7ae1-466e-bc64-b2b52e60b184')}
            loading={loading}
            label={t('General.Next')}
            disabled={loading}
            action={async () => await initiateRequest()}
          />
        </View>
      </PageContainer>
    </SafeAreaView>
  );
};

export default AbsherAlert;
