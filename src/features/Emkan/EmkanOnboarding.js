//@flow

import type {Node} from 'react';

import {useFocusEffect, useNavigation} from '@react-navigation/core';
import {CheckBoxV2} from '../../components/CheckboxV2';
import IconsV2 from '../../components/IconsV2';
import {TextInputField} from '../../components/InputFieldsV2';
import {Loader} from '../../components/Loader';
import Text from '../../components/TextV2/TextV2';
import Screen from '../sadad/components/screen';
import {PrivateRoutes} from '../../routes/RoutesList';
import {Util} from '../../util';
import {useCustomer} from './hooks/useCustomer';
import {useDeclaration} from './hooks/useDeclaration';
import {useEligibility} from './hooks/useEligibility';
import {EmkanOnboardingSteps} from './screens/onboarding/EmkanOnboardingSteps';

import React, {Fragment, useCallback, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {KeyboardAvoidingView, Platform, StyleSheet, View} from 'react-native';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {PageSpace} from 'urpay/components';
import {getUserEmail} from 'urpay/redux/redux.selectors';
import Animated, {
  useAnimatedKeyboard,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {NewCustomerOnboarding} from './components/NewCustomerOnboarding';
import {useKeyboardHeight} from './hooks/useKeyboardHeight';
import {ExistingCustomerOnboarding} from './components/ExistingCustomerOnboarding';
import {onboardingHeaderConfig} from './utils';
import {useStyle} from 'src/Theme/useStyle';

export const EmkanOnboarding = (): Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const translateStyle = useKeyboardHeight();
  const userEmail = useSelector(getUserEmail);
  const styles = useStyle(style);

  const [active, setActive] = useState(false);
  const [email, setEmail] = useState(userEmail);

  const {eligibility, getEligibility, eligibilityLoading} = useEligibility();
  const {getDeclaration, declarationLoading} = useDeclaration();
  const {customerLoading, createCustomer} = useCustomer();

  const toggleActive = () => setActive((value) => !value);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        await getEligibility();
      })();
    }, [])
  );

  const onPress = useCallback(async () => {
    let result = true;
    if (eligibility === 'EMKAN_CUSTOMER_NOT_FOUND') {
      const response = await createCustomer(email);
      result = response;
    }
    if (result) {
      const declaration = await getDeclaration();
      if (declaration) {
        navigation.navigate(PrivateRoutes.EMKAN.EMKAN_APPLICATION_FLOW, {
          declaration,
        });
      }
    }
  }, [email]);

  const isButtonDisabled = useMemo(
    () =>
      eligibility === 'ELIGIBLE'
        ? false
        : !active || !Util.Functions.HandleEmailChanging(email),
    [email, eligibility, active]
  );

  const bottomStickyButton = useMemo(
    () => ({
      label: t('ApplyNow.Button'),
      onPress: onPress,
      disabled: isButtonDisabled,
    }),
    [t, onPress, isButtonDisabled]
  );

  const isLoaderVisible = useMemo(
    () => eligibilityLoading || declarationLoading || customerLoading,
    [eligibilityLoading, declarationLoading, customerLoading]
  );

  return (
    <Screen
      withBottomPadding
      withBottomStickyButton
      bottomStickyBtn={bottomStickyButton}
      withHeaderLeftIcon={false}
      withHeaderRightIcon
      header={onboardingHeaderConfig}>
      <Animated.View style={[styles.container, translateStyle]}>
        <PageSpace />

        <Text weight="bold" size="24" align="center">
          {t('Emkan.Onboarding.Title')}
        </Text>

        <PageSpace size={heightPercentageToDP(4)} />

        <IconsV2
          name="Emkan-onboarding"
          width={widthPercentageToDP(30)}
          height={heightPercentageToDP(30)}
          style={styles.img}
        />

        <PageSpace size={heightPercentageToDP(6)} />
      </Animated.View>
      {eligibility === 'EMKAN_CUSTOMER_NOT_FOUND' ? (
        <NewCustomerOnboarding
          email={email}
          setEmail={setEmail}
          active={active}
          setActive={setActive}
        />
      ) : (
        <ExistingCustomerOnboarding />
      )}

      <Loader visible={isLoaderVisible} />
    </Screen>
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
    container: {flex: 1},
    stepperContainer: {gap: 6, alignSelf: 'center'},
    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    img: {aspectRatio: 1, alignSelf: 'center'},
  });
