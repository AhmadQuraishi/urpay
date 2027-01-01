// @flow

import getTestId from 'urpay/utils/getTestId';
import {StackActions, useNavigation} from '@react-navigation/core';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View, Dimensions, DeviceEventEmitter} from 'react-native';
import {useDispatch} from 'react-redux';
import {AppHeader} from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import Text from '../../../../components/TextV2';
import Icon from '../../../../components/IconsV2';
import {Util} from 'urpay/utils';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const width = Dimensions.get('window').width;

export const IvrCall = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {checkFamily} = useCheckFamily();

  const notificationAction = async () => {
    await checkFamily();
    navigation.dispatch(StackActions.pop(1));
  };

  const rightIcon = {
    icon: 'Cancel',
    action: () => navigation.dispatch(StackActions.pop(1)),
    fill: AppStylesV2.primary,
    size: 28,
    padding: 2,
  };

  React.useEffect(() => {
    const eventListener = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.IVR_ACTIVIATION,
      notificationAction
    );
    return () => {
      eventListener.remove();
    };
  }, [dispatch]);

  return (
    <PageContainer
      {...getTestId('PageContainer.e53bb686-f2c8-4115-9515-fd9878ca5fbc')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        headerText={t('IVR.Transfer.Title')}
        bgColor={AppStylesV2.background_default}
        rightIcon={[rightIcon]}
      />
      <PageSpace
        {...getTestId('PageSpace.1439d0cf-4587-4e10-bfbc-66fba76319c7')}
        size={50}
      />
      <PageContainer
        {...getTestId('PageContainer.f7ee381e-b71a-4c7e-9020-1bdff156d8ac')}
        bgColor={AppStylesV2.background_default}
        withPadding={true}
        withScroll={false}
        withBottomPadding={true}>
        <View
          {...getTestId('View.d3f14e68-2422-4370-a40c-0e6fdf957db0')}
          style={styles.mainContainer}>
          <Icon
            {...getTestId('Icon.c085f0df-b163-475e-b7ac-022a7485a031')}
            name="IVRCall2"
            style={styles.icon}
          />
          <PageSpace
            {...getTestId('PageSpace.647e459f-4fa3-40b4-85f2-aff1f5211003')}
            size={10}
          />
          <Text
            {...getTestId('Text.243f2e40-6321-42c2-949a-41a7acc4b94c')}
            size={16}
            weight="regular"
            color={AppStylesV2.content_paragraph}
            align="center">
            {t('IVR.Transfer.Description')}
          </Text>
        </View>
      </PageContainer>
    </PageContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    mainContainer: {
      flex: 1,
    },
    icon: {
      alignSelf: 'center',
      width: 180,
      height: 180,
    },
  });
