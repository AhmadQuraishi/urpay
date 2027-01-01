// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import PageContainer from '../../../components/PageContainer';
import TextV2 from '../../../components/TextV2';
import IconsV2 from '../../../components/IconsV2';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import API from 'urpay/api';
import {PublicRoutes} from 'src/routes/RoutesList';
import {useNavigation} from '@react-navigation/native';
import {Util} from 'urpay/utils';
import {PageSpace} from 'src/components';
import {getUniqueIdSync} from 'react-native-device-info';
import {SetToast} from 'urpay/redux/redux.actions';
import {AppHeader} from '../../../components/AppHeaderV2';
import {Loader} from '../../../components/Loader';
import {Dimensions, StyleSheet, View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import CardsTitle from 'src/components/CardsTitle/CardsTitle';
import verificationStyle from 'src/container/Profile.Verification/Style/Verification.style';
import AppContext from 'urpay/utils/AppContext';

const RegistrationProspectMobilePending = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const VerificationStyle = useStyle(verificationStyle);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [loading, setLoading] = React.useState(false);

  const removeAsync = async () => {
    try {
      setLoading(true);
      const poi = AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.POI, true);
      const response = await API.API_Calls.Authentication.removeDevice({
        poiNumber: poi,
        deviceId: getUniqueIdSync(),
        removalType: 'TRUSTED',
      });
      if (response.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger', false)
        );
        return;
      }
    } catch (e) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
    }
    await Util.SharedProcess.Logout();
    setLoading(false);
    navigation.navigate(PublicRoutes.AUTHENTICATION.LOGIN);
  };

  const rightIcon = {
    icon: 'Cancel',
    action: removeAsync,
    fill: AppStylesV2.primary,
    size: 28,
    padding: 2,
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.60d6dffa-c674-455b-9bce-fd566020f365')}
      bgColor={AppStylesV2.background_light}
      withPadding={true}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        rightIcon={[rightIcon]}
        headerText=""
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />
      <PageSpace
        {...getTestId('PageSpace.1394316d-301c-4d8b-9d3f-cfd27fcf5d13')}
        size={80}
      />
      <View
        {...getTestId('View.d91fe661-3fec-4311-b227-8db835aef52e')}
        style={styles.center}>
        <IconsV2
          {...getTestId('IconsV2.dd0e5e69-9830-4ad5-ab97-30566c3625d7')}
          name="ProspectDifferentMobile"
          style={styles.icon}
        />
        <PageSpace
          {...getTestId('PageSpace.1394316d-301d-4d8b-9d3f-cfd27fcf5d13')}
          size={20}
        />
        <CardsTitle
          {...getTestId('CardsTitle.b117ac0d-71be-4d44-89b1-62adf63d1994')}
          style={VerificationStyle.Main.titleContainer}
          title={t('LoginReg.Wrong.Title')}
          message={t('LoginReg.Wrong.Des')}
          textStyle={styles.cardTextStyle}
          messageFontSize={16}
          messageStyle={styles.cardMessageStyle}
        />
      </View>
      <Loader
        {...getTestId('Loader.18f4c30d-de0b-4541-87c4-5b9c9dbb827e')}
        visible={loading}
      />
    </PageContainer>
  );
};

export default RegistrationProspectMobilePending;

const style = (AppStylesV2) =>
  StyleSheet.create({
    title: {marginVertical: AppStylesV2.page_padding},
    icon: {width: 200, height: 200},
    center: {justifyContent: 'center', alignItems: 'center'},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    headerStyle: {
      paddingTop: 10,
      backgroundColor: AppStylesV2.background_light,
    },
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
