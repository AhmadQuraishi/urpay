// @flow

import getTestId from 'urpay/utils/getTestId';
import type {Node} from 'react';

import API from '../../api';
import {AppHeader} from '../../components/AppHeaderV2';
import Button from '../../components/ButtonV2';
import {CheckBoxV2} from '../../components/CheckboxV2';
import Text from '../../components/TextV2';
import React from 'react';

import {useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  BackHandler,

  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import {PageSpace} from 'urpay/components';
import {LOGIN_STATUS, SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {
  getLoginPendingTermsAndConditionVersion,
  getLoginStatus,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import WebView from 'react-native-webview';
import {CommonActions, useNavigation} from '@react-navigation/core';
import {PrivateRoutes, PublicRoutes} from '../../routes/RoutesList';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Loader} from '../../components/Loader';
import {getUniqueIdSync} from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Images from 'src/components/images';
import TextV2 from '../../components/TextV2';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/LoginProcess/loginProcess.actions.ts';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import AppContext from 'urpay/utils/AppContext';

export const TermsAndConditions = (): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const state = useSelector(getLoginPendingTermsAndConditionVersion);
  const [checked, setChecked] = useState(false);
  const [visible, setVisible] = useState(false);
  const [checkedPrivacy, setCheckedPrivacy] = useState(false);
  const [visiblePrivacy, setVisiblePrivacy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const loginStatus = useSelector(getLoginStatus);

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true
    );

    return () => {
      backHandler.remove?.();
      dispatch(SetIsTabsShowing(true));
    };
  }, [dispatch]);

  const isLoggedIn = useMemo(
    () => loginStatus === LOGIN_STATUS.USER_LOGGED_IN,
    [loginStatus]
  );

  const onAction = async () => {
    if (visible) {
      setChecked(true);
      setVisible(false);
    } else if (visiblePrivacy) {
      setCheckedPrivacy(true);
      setVisiblePrivacy(false);
    } else {
      if (isLoggedIn) {
        try {
          setSubmitting(true);
          const response =
            await API.API_Calls.Authentication.acceptNewTermsAfterLogin({
              termsVersion: state,
            });
          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            return;
          }
          setSubmitting(false);
          setTimeout(() => onLaterPressed(), 750);
        } catch (err) {
          dispatch(SetToast(API.getErrorMessage(err.errorCode), 'danger'));
        } finally {
          setSubmitting(false);
        }
      } else {
        navigation.navigate(PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE, {
          acceptTerms: true,
        });
      }
    }
  };

  const removeAsync = async () => {
    await Util.SharedProcess.Logout();
    dispatch(SetToast(t('general.messages.22'), 'success'));
    navigation.navigate('Registration');
  };

  const logout = async () => {
    try {
      setSubmitting(true);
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
      await removeAsync();
    } catch (e) {
      removeAsync();
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
    } finally {
      setSubmitting(false);
    }
  };

  const onLaterPressed = async () => {
    if (isLoggedIn) {
      dispatch(
        SetLoginProcessDataAction({pendingTermsAndConditionVersion: null})
      );
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
        })
      );
    } else {
      await logout();
    }
  };
  const buttonLabel = useMemo(() => {
    if (isLoggedIn) {
      if (visible || visiblePrivacy) {
        return t('Accept.Button');
      }
      return t('Done.Button');
    } else {
      if (visible || visiblePrivacy) {
        return t('Done.Button');
      }
      return t('Accept.Button');
    }
  }, [isLoggedIn, visible, t, visiblePrivacy]);

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.58439143-8801-4717-81d7-93ef21e414e2')}
      style={styles.container}>
      <AppHeader disableSafeArea 
        headerText={t(
          visiblePrivacy ? 'general.privacy' : 'TNC.ConsentTerms.Header'
        )}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollContainer}>
        <View
          {...getTestId('View.54627467-c7cb-49b2-9514-63107f64e0c5')}
          style={styles.subContainer}>
          {visible || visiblePrivacy ? (
            <WebView
              {...getTestId('WebView.bc37e931-5c1e-47b7-93ad-0571882a2a91')}
              originWhitelist={['*']}
              source={{
                uri: visiblePrivacy
                  ? Util.Constants.PRIVACY
                  : Util.Constants.TERMS_URL,
              }}
              containerStyle={styles.webview}
            />
          ) : (
            <View
              {...getTestId('View.f205fb6e-8223-4f09-8710-efda41fe0869')}
              style={styles.center}>
              <PageSpace
                {...getTestId('PageSpace.b1e579d7-8834-4dce-93c3-cb77695a9ff0')}
                size={40}
              />
              <Images
                {...getTestId('Images.7f2dea37-3832-49c9-9ebf-a2b13155191a')}
                name={'TermsAndConditions'}
                width={268}
                height={268}
              />
              <Text
                {...getTestId('Text.0918ae57-ba79-418f-86ee-098ef42fbd97')}
                size="24">
                {t('TNC.Consent.Title')}
              </Text>
              <PageSpace
                {...getTestId('PageSpace.651889e2-451c-453d-9432-0640def08597')}
                size={40}
              />
              <Text
                {...getTestId('Text.17957164-b453-4107-8c9a-aba56d8c9778')}
                align="center"
                weight="light"
                size="16"
                color={AppStylesV2.content_paragraph}>
                {t('TNC.Consent.Des')}
              </Text>
              <PageSpace
                {...getTestId('PageSpace.b8249612-3129-49da-86dd-1b82509599f5')}
                size={40}
              />
              <View>
                <View
                  {...getTestId('View.0b99f445-f248-42d6-ad3b-e23de1256505')}
                  style={styles.row}>
                  <CheckBoxV2
                    {...getTestId(
                      'CheckBoxV2.0695c672-6a45-45a6-b503-fd1ef89eb89f'
                    )}
                    color={AppStylesV2.primary}
                    isActive={checked}
                    size={20}
                    style={{marginHorizontal: 4}}
                    onClick={() => setChecked((value) => !value)}
                  />
                  <Text
                    {...getTestId('Text.0f86eeea-4d79-4a99-8120-665578f62fa3')}
                    align="center"
                    size="14"
                    color={AppStylesV2.content_paragraph}>
                    {t('TNC.Consent.Hint')}
                  </Text>
                  <TouchableOpacity
                    {...getTestId(
                      'TouchableOpacity.54fab596-fec2-402b-a200-888dfe165ac3'
                    )}
                    onPress={() => setVisible(true)}>
                    <Text
                      {...getTestId(
                        'Text.4882beac-a172-44f4-9d1c-3580b21df4b8'
                      )}
                      align="center"
                      size="14"
                      color={AppStylesV2.primary}>
                      {t('Terms&Conditions.Button')}
                    </Text>
                  </TouchableOpacity>
                </View>
                <PageSpace />
                <View
                  {...getTestId('View.0b99f445-f248-42d6-ad3b-e23de1256505')}
                  style={styles.row}>
                  <CheckBoxV2
                    {...getTestId(
                      'CheckBoxV2.0695c672-6a45-45a6-b503-fd1ef89eb89f'
                    )}
                    color={AppStylesV2.primary}
                    isActive={checkedPrivacy}
                    size={20}
                    style={{marginHorizontal: 4}}
                    onClick={() => setCheckedPrivacy((value) => !value)}
                  />
                  <Text
                    {...getTestId('Text.0f86eeea-4d79-4a99-8120-665578f62fa3')}
                    align="center"
                    size="14"
                    color={AppStylesV2.content_paragraph}>
                    {t('TNC.Consent.Hint')}
                  </Text>
                  <TouchableOpacity
                    {...getTestId(
                      'TouchableOpacity.54fab596-fec2-402b-a200-888dfe165ac3'
                    )}
                    onPress={() => setVisiblePrivacy(true)}>
                    <Text
                      {...getTestId(
                        'Text.4882beac-a172-44f4-9d1c-3580b21df4b8'
                      )}
                      align="center"
                      size="14"
                      color={AppStylesV2.primary}>
                      {t('general.privacy')}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        </View>
        <Loader
          {...getTestId('Loader.ce002cf5-9835-4794-8115-39b5f200e1f9')}
          visible={submitting}
        />
      </ScrollView>
      <View
        {...getTestId('View.08a5d7ee-9802-480f-9e31-76a08f63c9a1')}
        style={styles.bottomContainer}>
        {(visible || visiblePrivacy) && !isLoggedIn ? null : (
          <Button
            label={t(isLoggedIn ? 'Later.Button' : 'Decline.Button')}
            type="secondary"
            action={onLaterPressed}
          />
        )}

        <Button
          label={buttonLabel}
          disabled={
            visible || visiblePrivacy ? false : !checked || !checkedPrivacy
          }
          action={onAction}
        />
      </View>
    </SafeAreaView>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    webview: {height: heightPercentageToDP(100)},
    center: {alignItems: 'center'},
    row: {alignItems: 'center', flexDirection: 'row', gap: 2},
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
    },
    subContainer: {flex: 1, padding: AppStylesV2.page_padding},
    headerStyle: {
      paddingTop: 0,
      backgroundColor: AppStylesV2.background_light,
    },
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },

    bottomContainer: {
      justifyContent: 'flex-end',
      gap: 8,
      width: '100%',
      padding: AppStylesV2.page_padding,
      flex: 1,
    },
    scrollContainer: {
      height: Dimensions.get('window').height,
      marginBottom: Dimensions.get('window').height * 0.15,
    },
  });
