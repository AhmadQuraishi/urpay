import React, {useEffect, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {AppHeader} from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/components/TextV2/TextV2';
import {I18nManager, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import IconsV2 from 'src/components/IconsV2';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import Images from 'src/components/images';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useServicesForMoreLives} from '../hooks/useServicesForMoreLives';
import TopupModel from 'src/container/addMoney/components/topupModel';
import {RequestMoney} from 'src/components/kidRequestMoney/requestMoney';
import {ScrollView} from 'react-native-gesture-handler';
import {PageSpace} from 'urpay/components';
import GameContext from '../context/GameContext';

export const EarnMoreLives = () => {
  const {AppStylesV2} = useTheme();
  const isFocused = useIsFocused();
  const _styles = useStyle(styles);
  const {t} = useTranslation();
  const {servicesForEarnMoreLives, topupModelRef, requestMoneyRef} =
    useServicesForMoreLives();
  const navigation = useNavigation();

  useEffect(() => {
    if (isFocused) GameContext.isNavigatedToEarnExtraLives = false;
  }, [isFocused]);

  const rightIcon = useMemo(
    () => [
      {
        icon: 'Cancel',
        action: () => navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD),
      },
    ],
    [navigation]
  );

  return (
    <PageContainer
      style={_styles.container}
      withPadding={false}
      withScroll={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}>
      <AppHeader
        headerText={t('Eidiya.Quest.Header')}
        rightIcon={rightIcon}
        type="DEFAULT"
      />
      <ScrollView overScrollMode="never" bounces={false}>
        <View style={_styles.imageHeader}>
          <Images
            name="EidyaGameEarnMoreLivesBanner"
            width={'100%'}
            height={130}
            style={_styles.banner}
          />
          <View style={_styles.imageHeaderTitle}>
            <Text size="16" width="bold" color={AppStylesV2.content_inverted}>
              {t('Eidiya.Quest.Description1')}
            </Text>
          </View>
        </View>
        <View style={_styles.listTile}>
          <Text color={AppStylesV2.content_heading} size="20" weight="regular">
            {t('Eidiya.Quest.Section')}
          </Text>
          <PageSpace size={8} />
          <Text color={AppStylesV2.content_body} size="14" weight="regular">
            {t('Eidiya.Quest.Description2')}
          </Text>
        </View>
        <View style={_styles.listContainer}>
          {servicesForEarnMoreLives.map((service) => (
            <TouchableOpacity
              key={service.pageKey}
              onPress={() => {
                GameContext.isNavigatedToEarnExtraLives = true;
                service?.action();
              }}>
              <View style={_styles.ItemContainer}>
                <IconsV2
                  name={service.iconName}
                  fill={service.iconBG}
                  height={42}
                  width={42}
                />
                <Text
                  style={_styles.serviceName}
                  size="14"
                  color={AppStylesV2.content_body}
                  weight="regular">
                  {t(service.label)}
                </Text>
                <IconsV2
                  name={'ArrowRight'}
                  fill={AppStylesV2.content_paragraph}
                  width={20}
                  height={20}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <PageSpace size={50} />
      </ScrollView>
      <TopupModel ref={topupModelRef} />
      <RequestMoney ref={requestMoneyRef} />
    </PageContainer>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
    },
    listTile: {
      padding: AppStylesV2.page_padding,
    },
    listContainer: {
      gap: 12,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    ItemContainer: {
      alignItems: 'center',
      flexDirection: 'row',
      borderRadius: AppStylesV2.border_radius,
      paddingHorizontal: 16,
      paddingVertical: 16,
      gap: 16,
      backgroundColor: AppStylesV2.background_light,
      minHeight: 70,
    },
    serviceName: {
      flex: 1,
    },
    imageHeader: {
      alignItems: 'center',
      marginHorizontal: AppStylesV2.page_padding,
      marginTop: 20,
    },
    imageHeaderTitle: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      width: '50%',
      justifyContent: 'center',
      paddingHorizontal: 16,
    },
    banner: {
      borderRadius: 12,
      transform: I18nManager.isRTL
        ? [{rotate: '180deg'}, {scaleY: -1}]
        : undefined,
    },
  });
