import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {PageSpace} from 'src/components';
import {getScreenHight} from 'src/util/dimensionsUtil';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';
import AppUpgrade from 'src/assets/img/AppUpgrade.svg';

const ContentPlaceholder = ({isForceUpdate}) => {
  const {t} = useTranslation();
  const styles = useStyle(style);
  return (
    <View {...getTestId('View.3d69b65a-26ba-4030-8543-cb745f3b149e')}>
      <View
        {...getTestId('View.57ab566a-dc46-4fea-8800-1825afb17423')}
        style={styles.iconContainer}>
        <PageSpace
          {...getTestId('PageSpace.4f7e4b48-94ec-4576-8fdf-9749f7204bad')}
          size={getScreenHight(5)}
        />
        <AppUpgrade />
      </View>
      <PageSpace
        {...getTestId('PageSpace.088b2eff-0b8f-4fa0-ad79-fcebc1b21869')}
        size={getScreenHight(10)}
      />
      <View
        {...getTestId('View.884109eb-362c-4246-a6d6-d4fb3d8086f5')}
        style={styles.textContainer}>
        <Text
          {...getTestId('Text.532cca3d-0946-4355-b6f9-72cc9f4c39ad')}
          style={styles.title}>
          {t('Update.Enhancements.Title')}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.9ef642fa-9ae4-4e10-9f62-efda44c3fe6d')}
          size={getScreenHight(3)}
        />
        <Text
          {...getTestId('Text.63db0875-a160-45a0-a545-4e08ec027378')}
          style={styles.description}>
          {isForceUpdate
            ? t('Update.Force.Description')
            : t('Update.Enhancements.Description')}
        </Text>
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    iconContainer: {
      alignItems: 'center',
    },
    textContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      fontSize: 24,
      color: AppStylesV2.content_paragraph,
      fontWeight: '500',
    },
    description: {
      textAlign: 'center',
      width: getScreenHight(32),
      color: AppStylesV2.content_paragraph,
    },
  });

export default ContentPlaceholder;
