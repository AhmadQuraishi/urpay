// @flow

import type {Node} from 'react';

import Icon from '../../../components/Icons';
import Text from '../../../components/TextV2/TextV2';
import {ReferralCodeField} from '../components/ReferralCodeField';
import {ShareReferralCode} from '../components/ShareReferralCode';

import React, {Fragment} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  shareReferralCode: () => Promise<void> | void,
  copyReferralCode: () => Promise<void> | void,
  referralCode: string | null,
};

export const ReferralCodeTab = ({
  shareReferralCode,
  copyReferralCode,
  referralCode,
}: Props): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();

  return (
    <Fragment>
      <View
        {...getTestId('View.023f78cb-5fb8-445c-a90a-871eab8f9464')}
        style={styles.container}>
        <Icon
          {...getTestId('Icon.fcd7d8b0-513f-4572-a757-627ec47e571e')}
          name="referralCodeIllustration"
          height={217}
          width={237}
          style={styles.iconStyle}
        />
      </View>
      <View
        {...getTestId('View.9741e5a7-d810-4469-8de0-1e8cd625fb7e')}
        style={styles.contentContainer}>
        <Text
          {...getTestId('Text.9bcadfb8-d427-429c-951a-05cd64300f4c')}
          size="20"
          weight="bold"
          style={styles.titleText}>
          {t('Referral.AdultRef.Title2')}
        </Text>
        <Text
          {...getTestId('Text.a3ca5b64-b646-4e02-9df4-399462c29d83')}
          size="14"
          weight="regular"
          style={styles.descriptionText}
          color={AppStylesV2.base_color_6}>
          {t('Referral.AdultRef.Description2')}
        </Text>

        <ReferralCodeField
          {...getTestId(
            'ReferralCodeField.9d4a54bb-7f36-4c6a-bf8c-043a8d1873d7'
          )}
          copyReferralCode={copyReferralCode}
          referralCode={referralCode}
        />

        <ShareReferralCode
          {...getTestId(
            'ShareReferralCode.c24f7b29-c4c1-491e-b0a7-f76a81eb29d7'
          )}
          onShare={shareReferralCode}
          referralCode={referralCode}
        />
      </View>
    </Fragment>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  iconStyle: {
    marginTop: 36,
  },
  contentContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  titleText: {
    marginTop: 35,
    marginBottom: 10,
  },
  descriptionText: {
    marginVertical: 10,
    textAlign: 'center',
  },
});
