// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import Text from '../../../../components/TextV2';
import Icon from '../../../../components/IconsV2';
import {PrivateRoutes} from '../../../../routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const FamilyWalletHeader = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const navigation = useNavigation();

  return (
    <View
      {...getTestId('View.a539fa35-c89a-4beb-b05d-28a6da54d0d8')}
      style={styles.mainContainer}>
      <View
        {...getTestId('View.b5481058-06c3-4dec-aad3-f11ebe7b2450')}
        style={styles.row}>
        <Text
          {...getTestId('Text.cdcd1dee-aee2-4438-b67c-8ef8024aa758')}
          size="24"
          weight="regular"
          color={AppStylesV2.content_heading}
          style={{maxWidth: '60%'}}>
          {t('FamilyWallet.Members.Section')}
        </Text>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.3b957736-b26b-4bd5-961a-cc996b7a3b54'
          )}
          style={styles.stepperContainer}
          onPress={() =>
            navigation.navigate(PrivateRoutes.DASHBOARD.CREATE_FAMILY_WALLET)
          }>
          <Text
            {...getTestId('Text.60eb3b50-c6bc-43f9-a702-0604c8175800')}
            size="14"
            weight="light"
            color={AppStylesV2.primary}
            style={styles.stepperText}>
            {t('NewMember.Button')}
          </Text>
          <View
            {...getTestId('View.f2b932af-227d-4f19-8f63-eb1ce3ed673c')}
            style={styles.circle}>
            <Icon
              {...getTestId('Icon.396f2e14-3247-4508-b157-5f8b1189d369')}
              name="Plus"
              width={26}
              height={26}
              fill={AppStylesV2.content_inverted}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    circle: {
      borderRadius: 42,
      width: 42,
      height: 42,
      backgroundColor: AppStylesV2.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stepperText: {marginHorizontal: 10},
    mainContainer: {
      flex: 1,
      marginTop: 25,
      paddingHorizontal: 3,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  });
