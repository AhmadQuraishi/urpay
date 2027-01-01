import {useNavigation} from '@react-navigation/native';
import React, {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {
  I18nManager,
  Linking,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {AppHeader} from 'src/components/AppHeaderV2';
import IconsV2 from 'src/components/IconsV2';
import PageContainer from 'src/components/PageContainer';
import Text from 'src/components/TextV2/TextV2';
import {PrivateRoutes} from 'src/routes/RoutesList';

import {ScrollView} from 'react-native-gesture-handler';

import FastImage from 'react-native-fast-image';
import {RequestMoney} from 'src/components/kidRequestMoney/requestMoney';
import TopupModel from 'src/container/addMoney/components/topupModel';
import {PageSpace} from 'urpay/components';
import gameAnalyticsService from '../../utils/analytics';
import Config from '../../utils/config';
import {EVENTS_NAME, MORE_ATTEMPS_CLICK} from '../../utils/constants';
import useController from './useController';
import AppContext from 'urpay/utils/AppContext';

export const MoreAttempts = () => {
  const {AppStylesV2} = useTheme();

  const _styles = useStyle(styles);
  const {t} = useTranslation();
  const {moreAttempts, topupModelRef, requestMoneyRef} = useController();

  const navigation = useNavigation();
  const instance = Config.getInstance();
  const imageUrl = instance.getImageUrl('moreLivesBanner');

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
          <FastImage
            resizeMode="contain"
            source={{
              uri: imageUrl,
            }}
            style={{
              flex: 1,
              height: 150,
              width: '100%',
            }}
          />
        </View>
        <View style={_styles.listTile}>
          <Text color={AppStylesV2.content_heading} size="20" weight="regular">
            {t('Eidiya.Quest.Section')}
          </Text>

          <Text color={AppStylesV2.content_body} size="14" weight="regular">
            {t('Eidiya.Quest.Description2')}
          </Text>
        </View>
        <View style={_styles.listContainer}>
          {moreAttempts.map((service) => (
            <TouchableOpacity
              key={service.pageKey}
              onPress={() => {
                Linking.openURL(service.cta);
                AppContext.put(MORE_ATTEMPS_CLICK, service, true);
                gameAnalyticsService.logEvent(
                  EVENTS_NAME.MORE_SELECT_ITEM_ATTEPTS,
                  {service_name: service?.name}
                );
              }}>
              <View style={_styles.ItemContainer}>
                <IconsV2
                  name={service.iconName}
                  fill={AppStylesV2[service.iconBG]}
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
      overflow: 'hidden',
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
