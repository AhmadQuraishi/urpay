import getTestId from 'urpay/utils/getTestId';
import React, {useState} from 'react';
import {StatusBar, StyleSheet, View, useWindowDimensions} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/core';
import Modal from 'react-native-modal';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {Loader} from '../../components/Loader';
import {PrivateRoutes} from '../../routes/RoutesList';
import Icon from '../../components/IconsV2';
import Text from '../../components/TextV2';
import ButtonV2 from '../../components/ButtonV2';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const REGISTER_ERROR = {
  title: 'Tadawul.UpdateInfo.Title',
  desc: 'Tadawul.UpdateInfo.Description',
  cancel: 'Later.Button',
  submit: 'Tadawul.UpdateInfo.Button',
};

const NON_REGISTER_ERROR = {
  title: 'Tadawul.UpdateInfo.Title',
  desc: 'Tadawul.UpdateInfo.Description',
  cancel: 'Later.Button',
  submit: 'Tadawul.UpdateInfo.Button',
};

const TadawulLanding = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {bottom} = useSafeAreaInsets();
  const {width, height} = useWindowDimensions();
  const params = useRoute().params;
  const [isLoading, setLoading] = useState(true);
  const [errors, setErrors] = useState(REGISTER_ERROR);
  const dispatch = useDispatch();

  React.useEffect(() => {
    getPortfolios();
    return () => {};
  }, []);

  const getPortfolios = async () => {
    try {
      const resp = await API.API_Calls.Tadawul.getPortfolios();

      if (resp.withError) {
        showError(resp.errorCode);
      } else {
        navigation.goBack();

        API.setHeaderData({xIdentityToken: resp.body?.token});
        navigation.navigate(PrivateRoutes.TADAWUL.TADAWUL, {
          screen: PrivateRoutes.TADAWUL.PORTFOLIOS,
          params: {
            ...resp.body,
          },
        });
        setLoading(false);
      }
    } catch (e) {
      const errorCode = e?.header?.status || e?.errorCode;
      showError(errorCode);
    }
  };

  const showError = (errorCode = 'E380007') => {
    if (errorCode === 'E200010' || errorCode === 'E200011') {
      setLoading(false);
      setErrors(errorCode === 'E200010' ? REGISTER_ERROR : NON_REGISTER_ERROR);
    } else {
      navigation.goBack();
      dispatch(SetToast(API.getErrorMessage(errorCode), 'danger'));
    }
  };

  const onClose = () => {
    navigation.goBack();
  };

  if (isLoading) {
    return (
      <Loader
        {...getTestId('Loader.0a1f98e1-3417-49ea-acaa-305e69cac647')}
        visible={true}
      />
    );
  }

  return (
    <Modal
      {...getTestId('Modal.2ea92cc9-5280-4c8a-bcc5-9fe7e1558612')}
      isVisible={true}
      style={styles.modal}
      backdropColor={AppStylesV2.new_color_1}
      onBackdropPress={onClose}>
      <View
        {...getTestId('View.a8fde09a-335b-4fd0-bdad-60024ff78e81')}
        style={[
          {
            width: width,
          },
          styles.requestModalParentContainer,
        ]}>
        <View
          {...getTestId('View.9bdd9de7-b8d9-474e-b6d6-63b62bd184da')}
          style={styles.modalHeader}>
          <View
            {...getTestId('View.5ff1ee7e-cd1c-4d2c-8f0f-c671c0d3ed62')}
            style={styles.bar}
          />
          <View {...getTestId('View.4c366c02-0de6-4d19-a759-229cf008cf20')}>
            <Icon
              {...getTestId('Icon.2dc35559-5c6f-49c0-8f39-7ef41c5bc66a')}
              name={'CircleInfo'}
              width={80}
              height={80}
              fill={AppStylesV2.primary}
            />
          </View>
        </View>
        <View
          {...getTestId('View.40288c91-7014-4b8f-9002-0ca9b3afaf34')}
          style={[styles.requestModalChildContainer, {paddingBottom: bottom}]}>
          <View
            {...getTestId('View.7c5ed821-65b6-4282-b4ba-c3461cd7f223')}
            style={styles.subHeaderContainer}>
            <Text
              {...getTestId('Text.bdf66b7e-04ef-4733-9e5d-30f8da17f351')}
              size={24}
              color={AppStylesV2.content_heading}
              align="center">
              {t(errors.title)}
            </Text>
            <View
              {...getTestId('View.15b1a5d3-94fe-40f8-890c-93f218dba8dc')}
              style={styles.descContainer}>
              <Text
                {...getTestId('Text.a9c1a23f-771e-4675-8779-013a30592ac2')}
                size={16}
                weight="regular"
                color={AppStylesV2.content_paragraph}
                align="center">
                {t(errors.desc)}
              </Text>
            </View>
          </View>
          <View {...getTestId('View.cc528c59-0e12-4013-acbc-f5ebba66cf8c')}>
            <ButtonV2
              {...getTestId('ButtonV2.cf73f921-6222-4836-987e-dc2ec9fd3ac6')}
              label={t(errors.cancel)}
              size={'large'}
              action={onClose}
              type={'secondary'}
            />
            <View
              {...getTestId('View.18a93800-bbf6-4b12-9dca-c9ebad8aa077')}
              style={{
                marginBottom: 8,
              }}
            />
            <ButtonV2
              {...getTestId('ButtonV2.7a7e61e1-dc25-43c1-ba3a-7ea48d4350b7')}
              label={t(errors.submit)}
              size={'large'}
              action={() => {}}
              type={'primary'}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default TadawulLanding;

const style = (AppStylesV2) =>
  StyleSheet.create({
    requestModalParentContainer: {
      borderTopStartRadius: 24,
      backgroundColor: AppStylesV2.background_default,
      borderTopEndRadius: 24,
    },
    requestModalChildContainer: {
      paddingHorizontal: 10,
      paddingBottom: 16,
    },
    modalHeader: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 8,
      // paddingBottom: 32,
    },
    bar: {
      backgroundColor: AppStylesV2.primary,
      height: 4,
      width: 80,
      opacity: 0.3,
      borderRadius: 100,
      marginBottom: 32,
    },
    modal: {
      justifyContent: 'flex-end',
      // alignItems: 'center',
      margin: 0,
    },
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      paddingTop: StatusBar.currentHeight,
    },
    headerContainer: {
      // height: 240,
      backgroundColor: AppStylesV2.primary,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
    },
    subHeaderContainer: {
      alignItems: 'center',

      paddingHorizontal: 16,
      paddingBottom: 19,
      paddingTop: 32,
    },
    descContainer: {
      paddingBottom: 32,
      paddingTop: 16,
    },
  });
