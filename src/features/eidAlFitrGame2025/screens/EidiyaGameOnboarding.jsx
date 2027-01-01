//@flow

import {useNavigation} from '@react-navigation/core';
import {Fragment, useCallback, useEffect, useRef, useState} from 'react';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {ScrollView, StyleSheet, View} from 'react-native';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import Images from 'src/components/images';
import PageContainer from 'src/components/PageContainer';
import Text from 'src/components/TextV2';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import {GameInstructions} from '../components/GameInstructions';
import GameContext from '../context/GameContext';
import {PageSpace} from 'urpay/components';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {Node} from 'react';
import {useCheckEidGameEligibility} from '../hooks/useCheckEidGameEligibility';
import {NotEligibleModal} from '../components/NotEligibleModal';

export const EidiyaGameOnboarding = (): Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const _styles = useStyle(styles);
  const {bottom} = useSafeAreaInsets();

  const [buttonLoading, setButtonLoading] = useState(false);

  const {checkBudgetConsumed} = useCheckEidGameEligibility();
  const isBudgetConsumed = useRef(false);
  const isTargetWalletEligible = useRef(true);
  const notEligibleRef = useRef(null);

  useEffect(() => {
    (async () => {
      setButtonLoading(true);
      const response = await checkBudgetConsumed();
      setButtonLoading(false);
      if (response) {
        isBudgetConsumed.current = response.isBudgetConsumed;
        isTargetWalletEligible.current = response.isTargetWalletEligible;
      }
    })();
  }, []);

  const onButtonPress = useCallback(() => {
    if (isBudgetConsumed.current || !isTargetWalletEligible.current) {
      notEligibleRef.current?.open();
    } else {
      GameContext.setOnboardingCompleted();
      navigation.navigate(PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_GAME_2025);
    }
  }, []);

  return (
    <Fragment>
      <PageContainer
        withScroll={false}
        withPadding={false}
        withBottomPadding={false}
        bgColor={AppStylesV2.background_default}
        bounces={false}>
        <AppHeader
          headerText={t('Eidiya.Tuto.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: navigation.goBack,
          }}
          type="ACTION"
        />
        <ScrollView bounces={false} overScrollMode="never">
          <View style={_styles.headerImageContainer}>
            <Images
              name="ediyaGame25Onboarding"
              width={getScreenWidth()}
              height={245}
            />
            <View style={_styles.header}>
              <Text
                style={_styles.welcomeText}
                color={AppStylesV2.content_inverted}
                size={'24'}
                weight="bold">
                {t('Eidiya.Tuto.Title1')}
              </Text>
              <Text
                style={_styles.descriptionText}
                color={AppStylesV2.content_inverted}
                size={'14'}
                weight="light">
                {t('Eidiya.Tuto.Description1')}
              </Text>
            </View>
          </View>

          <View style={_styles.titleContainer}>
            <Text
              style={_styles.titleText}
              color={AppStylesV2.content_body}
              size={'18'}
              weight="bold">
              {t('Eidiya.Tuto.Title2')}
            </Text>
          </View>
          <GameInstructions />
        </ScrollView>
        <View style={_styles.button}>
          <Button label={t('LetsPlay.Button')} action={onButtonPress} />
        </View>
        <PageSpace size={bottom} />
      </PageContainer>
      <NotEligibleModal ref={notEligibleRef} />
    </Fragment>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    itemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
      marginTop: 12,
    },
    container: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 24,
      borderWidth: 1.5,
      margin: AppStylesV2.page_padding,
      padding: 20,
      borderColor: AppStylesV2.border_action,
    },
    button: {
      margin: AppStylesV2.page_padding,
    },
    header: {
      alignItems: 'center',
    },
    border: {
      backgroundColor: AppStylesV2.border_dark,
      height: 1,
      marginTop: 16,
    },
    titleContainer: {
      marginHorizontal: 24,
      borderBottomColor: AppStylesV2.border_dark,
      borderBottomWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 30,
      marginBottom: 20,
    },
    titleText: {
      position: 'absolute',
      backgroundColor: AppStylesV2.background_default,
      paddingHorizontal: 16,
    },
    welcomeText: {
      textAlign: 'center',
      width: '85%',
    },
    descriptionText: {
      textAlign: 'center',
      width: '85%',
      marginTop: 10,
    },
    headerImageContainer: {
      backgroundColor: AppStylesV2.background_action,
      paddingBottom: 20,
      borderBottomEndRadius: 30,
      minHeight: '30%',
    },
  });
