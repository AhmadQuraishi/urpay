// @flow

import getTestId from 'urpay/utils/getTestId';
import {StackActions, useNavigation} from '@react-navigation/core';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import {useDispatch} from 'react-redux';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeaderV2';
import Text from '../../components/TextV2';
import Icon from '../../components/IconsV2';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import Button from '../../components/ButtonV2';
import {PrivateRoutes} from '../../routes/RoutesList';
import Images from 'src/components/images';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const OnboardingFamilyWallet = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      if (
        navigation.getState().routes[navigation.getState().routes.length - 1]
          .name !== PrivateRoutes.DASHBOARD.CREATE_FAMILY_WALLET
      ) {
        dispatch(SetIsTabsShowing(true));
      }
    };
  }, [dispatch, navigation]);

  const rightIcon = React.useMemo(
    () => [
      {
        icon: 'Cancel',
        action: navigation.goBack,
      },
    ],
    []
  );

  const labels = [
    t('Family.Onboarding.Label1'),
    t('Family.Onboarding.Label2'),
    t('Family.Onboarding.Label3'),
  ];

  return (
    <PageContainer
      {...getTestId('PageContainer.5b589aa7-7a70-4391-876a-46ddcea4cad4')}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        rightIcon={rightIcon}
        headerText={t('Family.Onboarding.Header')}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />
      <View
        {...getTestId('View.1c7f2e24-96f4-464e-911b-f4af172b6969')}
        style={styles.marginTop}>
        <Images
          {...getTestId('Images.4633d8a3-2945-4b0b-8a01-426b536d00fe')}
          name={'family-wallet'}
          style={styles.img}
        />
        <View
          {...getTestId('View.5843ede1-434f-456b-b046-75fd0a5ff23b')}
          style={styles.paddingHorizontal}>
          <Text
            {...getTestId('Text.0c612dd7-b84d-466e-9143-9ddfd53a8f26')}
            size="24"
            weight="regular"
            color={AppStylesV2.content_heading}
            align="center">
            {t('Family.Onboarding.Title')}
          </Text>
          <View
            {...getTestId('View.dd2cf5f6-809e-4465-9135-c3a4dd944f26')}
            style={styles.itemsContainer}>
            {labels.map((item, index) => (
              <View
                {...getTestId('View.0ce2ff46-eb06-4e4a-a78e-164bfb8d2b9b')}
                key={`OnboardingFamilyWallet-${index}`}
                style={styles.row}>
                <Icon
                  {...getTestId('Icon.dd537148-1efd-4573-aca7-0d56838dee95')}
                  name="TickCircle"
                  width={24}
                  height={24}
                  fill={AppStylesV2.primary}
                />
                <Text
                  {...getTestId('Text.7bb7d592-ae43-4933-8a6b-9c388fb59f61')}
                  size="16"
                  color={AppStylesV2.content_heading}
                  style={styles.item}>
                  {item}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
      <View
        {...getTestId('View.6ea4b2bd-4b45-4f69-b747-8cfb3ea52588')}
        style={styles.bottom}>
        <Button
          label={t('GetStarted.Button')}
          action={() =>
            navigation.dispatch(
              StackActions.replace(
                PrivateRoutes.DASHBOARD.CREATE_FAMILY_WALLET,
                {isOnboarding: true}
              )
            )
          }
        />
      </View>
    </PageContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    itemsContainer: {margin: 15},
    bottom: {
      // flex: 1,
      justifyContent: 'flex-end',
      paddingHorizontal: 16,
    },
    item: {marginHorizontal: 10},
    row: {
      alignItems: 'center',
      flexDirection: 'row',
      marginTop: 30,
    },
    paddingHorizontal: {paddingHorizontal: 15},
    img: {
      width: Dimensions.get('window').width * 0.65,
      height: Dimensions.get('window').height / 3,
      resizeMode: 'contain',
      alignSelf: 'center',
    },
    marginTop: {marginTop: 30},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
