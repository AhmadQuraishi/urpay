//@flow

import type {Node} from 'react';

import {EmkanOnboardingSteps} from '../screens/onboarding/EmkanOnboardingSteps';

import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const ExistingCustomerOnboarding = (): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <View style={styles.bottomContainer}>
      <View style={styles.stepperContainer}>
        <EmkanOnboardingSteps
          type="step"
          data={[
            AppStylesV2.solid_color_12,
            AppStylesV2.background_accent,
            AppStylesV2.new_color_4,
          ]}
        />
        <EmkanOnboardingSteps
          type="text"
          data={[
            t('Emkan.Onboarding.Label1'),
            t('Emkan.Onboarding.Label2'),
            t('Emkan.Onboarding.Label3'),
          ]}
        />
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    bottomContainer: {
      position: 'absolute',
      bottom: heightPercentageToDP(12),
      alignSelf: 'center',
      width: '100%',
    },
    stepperContainer: {gap: 6, alignSelf: 'center'},
  });
