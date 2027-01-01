import getTestId from 'urpay/utils/getTestId';
import React, {useEffect} from 'react';
import {Linking, Platform, View, StyleSheet, BackHandler} from 'react-native';
import {AppHeader} from '../AppHeaderV2';
import TextV2 from '../../components/TextV2';
import {useTranslation} from 'react-i18next';
import ButtonV2 from '../../components/ButtonV2';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {Util} from 'urpay/utils';
import Images from 'src/components/images';
import {RootReducer} from '../../../App';
import {
  LOGIN_STATUS,
  SetLoginProcessDataAction,
} from '../../redux/redux.actions';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const ForceFeatureUpdate = (props) => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  const {t} = useTranslation();
  const {LoginStatus} = RootReducer.getState();
  const storeUrl = Platform.select({
    ios: Util.Constants.URPAY_DEEPLINK.IOS,
    android: Util.Constants.URPAY_DEEPLINK.AOS,
  });
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true
    );
    return () => backHandler.remove?.();
  }, []);
  const handleNavigation = React.useCallback(() => {
    props?.toggleForceUpdate();
    if (LoginStatus !== LOGIN_STATUS.USER_LOGGED_IN) {
      dispatch(
        SetLoginProcessDataAction({
          isChangeMobile: false,
          isChangeMobileRequireVerification: false,
          isDefault: false,
        })
      );
    }
  }, [LoginStatus]);
  return (
    <View
      {...getTestId('View.8b9995b9-ab99-4694-8fda-3943d3154c84')}
      style={styles.mainScreensStyle}
      bounces={false}
      showsVerticalScrollIndicator={false}>
      <AppHeader
        headerText={t('Update.NewFeature.Header')}
        rightIcon={[
          {
            icon: 'Cancel',
            action: () => handleNavigation(),
          },
        ]}
      />
      <View
        {...getTestId('View.561189c8-b52e-43b9-807a-dcd9c840230b')}
        style={styles.contentWrapper}>
        <View
          {...getTestId('View.4972c1b5-d98d-43f8-acab-ea4b99179448')}
          style={styles.imageContainer}>
          <Images
            {...getTestId('IconsV2.0b50465f-7255-464f-8cea-ea5ac86edbff')}
            name={'AppInstallationPana2'}
            width={Util.Functions.GetDeviceDimensions().width / 1.99}
            height={Util.Functions.GetDeviceDimensions().height / 2.9}
          />
        </View>
        <View
          {...getTestId('View.e0810609-f478-4162-ab46-ba60ea366488')}
          style={{}}>
          <TextV2
            {...getTestId('TextV2.1aec49dd-baa8-4efb-8da7-bc4120692ff8')}
            size={'24'}
            style={{marginBottom: 24}}
            align={'center'}
            weight={'bold'}
            color={AppStylesV2.content_heading}>
            {t('Update.NewFeature.Title')}
          </TextV2>
          <TextV2
            {...getTestId('TextV2.e66f82a2-f69e-46df-904f-bb953647538a')}
            size={'16'}
            color={AppStylesV2.content_paragraph}
            weight={'light'}
            align={'center'}>
            {t('Update.NewFeature.Description')}
          </TextV2>
        </View>
        <View
          {...getTestId('View.54e885a2-c1f6-4aef-a84f-265a9f31c663')}
          style={styles.buttonContainer}>
          <ButtonV2
            {...getTestId('ButtonV2.5eec4a72-d63e-4fb2-87c1-5bcc69b354b6')}
            label={t('UpdateNow.Button')}
            action={async () => await Linking.openURL(storeUrl)}
          />
        </View>
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainScreensStyle: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      paddingTop: 14,
    },
    buttonContainer: {
      justifyContent: 'space-between',
      marginHorizontal: 16,
    },
    imageContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    contentWrapper: {
      flex: 1,
      justifyContent: 'space-around',
      paddingHorizontal: AppStylesV2.page_padding,
    },
  });

export default ForceFeatureUpdate;
