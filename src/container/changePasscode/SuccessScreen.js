//@flow

import getTestId from 'urpay/utils/getTestId';
import React, {useCallback} from 'react';
import {StyleSheet, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import TextV2 from '../../components/TextV2';
import Icon from '../../components/IconsV2';
import ButtonV2 from '../../components/ButtonV2';
import {useDispatch} from 'react-redux';

import {
  LOGIN_STATUS,
  SetLoginProcessDataAction,
  SetLoginStatus,
} from 'urpay/redux/redux.actions';
import AppContext, {DISABLED_POST_BALANCE} from 'urpay/utils/AppContext';
import API from 'urpay/api';
import type {Node} from 'react';

import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const ChangePasscodeSuccessScreen = (): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const handleButtonPress = useCallback(() => {
    AppContext.put(DISABLED_POST_BALANCE, false);
    API.setHeaderData({
      securityToken: undefined,
    });
    dispatch(
      SetLoginProcessDataAction({
        securityToken: undefined,
        refreshSecurityToken: undefined,
      })
    );
    // dispatch(SetLoginProcessDataAction({showPasscode: true}));
    dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
  }, [AppContext, dispatch]);

  return (
    <View
      {...getTestId('View.284816a5-7506-4033-9d39-05bf3a8de5dd')}
      style={styles.container}>
      <View
        {...getTestId('View.d7366d5b-ecdd-4907-aa0c-91e544763d80')}
        style={{alignItems: 'center'}}>
        <Icon
          {...getTestId('Icon.fddeaeea-7d9b-4af6-926c-61a0b58de2e0')}
          name={'SuccessIconScreen'}
          width={160}
          height={160}
        />
      </View>
      <TextV2
        {...getTestId('TextV2.0ebbba62-2052-4040-ba09-02badde415be')}
        size={42}
        weight="bold"
        color={AppStylesV2.content_inverted}
        style={{textAlign: 'center', marginTop: 32}}>
        {t('SuccessMsg.Title')}
      </TextV2>
      <TextV2
        {...getTestId('TextV2.654f578a-2ee5-47a4-8260-465122290381')}
        size={16}
        weight="bold"
        color={AppStylesV2.content_inverted}
        style={{textAlign: 'center', marginTop: 24}}>
        {t('Passcode.Change.SuccessDesc')}
      </TextV2>

      <View
        {...getTestId('View.33bc05f2-298b-4254-972f-a9b3ad50083a')}
        style={styles.bottom}>
        <ButtonV2
          {...getTestId('ButtonV2.2615f68a-5b89-4deb-9edf-e4faba1c5996')}
          label={t('General.Done')}
          textColor={AppStylesV2.content_inverted}
          type={'primary'}
          size={'medium'}
          containerStyle={styles.butttonStyle}
          action={handleButtonPress}
        />
      </View>
    </View>
  );
};
export default ChangePasscodeSuccessScreen;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_action,
      justifyContent: 'center',
      paddingTop: 120,
    },
    bottom: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    butttonStyle: {
      marginBottom: 30,
      margin: 16,
    },
  });
