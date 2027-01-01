// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {useNavigation} from '@react-navigation/native';
import PasscodeV2 from '../../../../components/PasscodeV2';
import {useTranslation} from 'react-i18next';
import {HeaderWithSteps} from 'src/components/HeaderWithSteps';
import PageContainer from '../../../../components/PageContainer';
import API from 'urpay/api';
import {SetToast} from 'src/redux/redux.actions';
import {Util} from 'urpay/utils';
import {PublicRoutes as PBL_Routes} from '../../../../routes/RoutesList';
import {useDispatch, useSelector} from 'react-redux';

import {Loader} from '../../../../components/Loader';
import {getMobile, getPoiNumber} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

const ChangeMobilePasscode = () => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();

  const dispatch = useDispatch();
  const loginMobile = useSelector(getMobile);
  const loginPoiNumber = useSelector(getPoiNumber);
  const {t, i18n} = useTranslation();
  const [submitting, setSubmitting] = React.useState(false);

  const onSubmit = React.useCallback(async (passcode) => {
    return new Promise(async (resolve, reject) => {
      setSubmitting(true);
      let familyRequstResponse;
      try {
        familyRequstResponse =
          await API.API_Calls.Family.createVerifyMobileFamilyRequest({
            passCode: passcode,
            familyMemberNewMobileNumber: loginMobile,
            poiNumber: loginPoiNumber,
            poiType: Util.Functions.GetIDType(loginPoiNumber),
          });
        if (familyRequstResponse.withError === true) {
          dispatch(
            SetToast(
              API.getErrorMessage(familyRequstResponse.errorCode),
              'danger'
            )
          );
          setSubmitting(false);
          reject();
          return;
        } else {
          resolve();
          setSubmitting(false);
          navigation.push(PBL_Routes.AUTHENTICATION.ChangeMobileSuccess);
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        setSubmitting(false);
        reject();
        return;
      }
    });
  }, []);

  return (
    <View
      {...getTestId('View.213ec168-466b-456b-a4bd-bdf96bf746f2')}
      style={{flex: 1, backgroundColor: AppStylesV2.background_default}}>
      <AppHeader
        statusBarStyle={'dark-content'}
        headerText={t('LoginReg.LoginPasscode.Title')}
        leftIcon={{icon: 'ArrowLeft', action: navigation.goBack}}
      />
      <PageContainer
        {...getTestId('PageContainer.63d75ee8-fae9-4972-ad60-c611b06fca5e')}
        bgColor={AppStylesV2.background_default}>
        <HeaderWithSteps
          {...getTestId('HeaderWithSteps.8a3bff05-6668-4e39-88d4-672f7e240e4f')}
          title={t('LoginReg.LoginPasscode.Title')}
          subTitle={t('LoginReg.LoginPasscode.Description')}
          containerStyle={{alignItems: 'center'}}
          subTitleAlignment={'center'}
        />
        <PasscodeV2
          {...getTestId('PasscodeV2.1849750b-9bec-4af1-bc0e-8170596280be')}
          submitting={false}
          onSubmit={onSubmit}
          forgotPasswordVisable={false}
        />
      </PageContainer>
      <Loader
        {...getTestId('Loader.ef6e0d32-bf38-4fc8-893b-5dec812455a9')}
        visible={submitting}
      />
    </View>
  );
};

export default ChangeMobilePasscode;
