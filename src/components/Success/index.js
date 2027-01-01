// @flow

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import getTestId from 'urpay/utils/getTestId';
import {View, StyleSheet} from 'react-native';

import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {useTheme} from 'src/Theme/useTheme';
import {SetAccountParentVerification} from 'urpay/redux/redux.actions';
import {SuccessScreenV2} from '../SuccessScreen';
import PageContainer from '../PageContainer';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onPress?: () => void | Promise<void>,
  message?: string,
  title?: string,
  onMountCall?: () => void | Promise<void>,
};

export const Success = (props: Props): React.Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  React.useEffect(() => {
    props.onMountCall?.();
  }, [props.onMountCall]);
  const onDone = React.useCallback(() => {
    if (props.onPress) {
      props?.onPress?.();
    } else {
      navigation.goBack();
      dispatch(
        SetAccountParentVerification({
          activeStep: 0,
          numberOfSteps: 0,
          phoneNumber: '',
          name: '',
          parentNationalID: '',
        })
      );
    }
  }, [props.onPress, dispatch, navigation]);

  return (
    <View style={styles.container}>
      <SuccessScreenV2
        {...getTestId('SuccessScreenV2.NzY5ZGE0NzMtYWKj')}
        animation={'SuccessAnimation'}
        title={props.title || t('SuccessMsg.Title')}
        description={{
          text: props.message || t('FamilyWallets.KidInfo.Description'),
        }}
        btn={{
          label: t('General.Done'),
          action: onDone,
        }}
      />
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {height: '100%'},
  });
