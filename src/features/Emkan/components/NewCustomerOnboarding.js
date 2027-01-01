//@flow

import type {Node} from 'react';

import {CheckBoxV2} from '../../../components/CheckboxV2';
import {TextInputField} from '../../../components/InputFieldsV2';
import Text from '../../../components/TextV2/TextV2';
import {useKeyboardHeight} from '../hooks/useKeyboardHeight';
import {EmkanOnboardingSteps} from '../screens/onboarding/EmkanOnboardingSteps';

import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import Animated from 'react-native-reanimated';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {PageSpace} from 'urpay/components';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  active: boolean,
  setActive: (value: boolean) => void,
  email: string,
  setEmail: (value: string) => void,
};

export const NewCustomerOnboarding = ({
  email,
  setEmail,
  active,
  setActive,
}: Props): Node => {
  const {t} = useTranslation();
  const translateStyle = useKeyboardHeight();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const toggleActive = () => setActive(!active);

  return (
    <Animated.View style={[styles.bottomContainer, translateStyle]}>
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
      <PageSpace size={heightPercentageToDP(6)} />
      <TextInputField
        label={t('Emkan.Register.Label1')}
        keyboardType="email-address"
        value={email}
        onChange={setEmail}
      />
      <PageSpace />
      <View style={styles.checkboxContainer}>
        <CheckBoxV2
          color={AppStylesV2.content_accent}
          isActive={active}
          size={20}
          onClick={toggleActive}
        />
        <Text size="14">{t('Emkan.Register.Checkbox')}</Text>
      </View>
    </Animated.View>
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
    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
  });
