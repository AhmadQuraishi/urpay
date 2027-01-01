// @flow

import * as React from 'react';
import {useCallback} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {analytics} from 'src/analytics';
import style from './styles';
import Text from 'src/components/TextV2/TextV2';
import {Avatar} from 'src/components/Avatar';
import Tags from 'src/components/TagsV2';
import {useTranslation} from 'react-i18next';
import type {DigitalGiftLandscapeCardProps} from './types';
import {formateDate} from 'src/v2/features/marketplace/digital/util';
import {useNavigation} from '@react-navigation/core';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const DigitalGiftLandscapeCard = ({
  isSender,
  item,
  index,
}: DigitalGiftLandscapeCardProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const fullName = isSender ? item.receiver_name : item.sender_name;
  const occasion = item.occasion_description;
  const isOpen = item.is_opened;
  const giftDate = formateDate(item?.created_at);

  const onPress = useCallback(() => {
    analytics.onButtonPress('GiftOrderCard');
    navigation.navigate(
      isSender
        ? MarketPlaceRoutesList.DIGITAL.GIFT_DETAILS
        : MarketPlaceRoutesList.DIGITAL.NEW_GIFT,
      {
        giftOrderId: item.order_id,
        isSender: isSender,
      }
    );
  }, [isSender, item.order_id]);

  return (
    <TouchableOpacity
      
      onPress={onPress}
      style={styles.cardButton}>
      <View
        
        style={styles.cardContainer}>
        <View
          
          style={styles.cardContent}>
          <Avatar
            type="icon"
            size={42}
            name="dmpSplit-egift-avatar"
            bgColor={AppStylesV2.background_default}
          />
          <View
            
            style={styles.cardInfo}>
            <Text
              
              numberOfLines={1}
              color={AppStylesV2.content_heading}
              size={16}
              weight={510}>
              {fullName}
            </Text>
            <Text
              
              color={AppStylesV2.content_paragraph}
              size={12}
              weight={510}
              style={styles.occasionText}>
              {occasion}
            </Text>
            <Text
              
              color={AppStylesV2.content_heading}
              size={12}
              weight={510}>
              {giftDate}
            </Text>
          </View>
          <View
            >
            <Tags
              index={index}
              
              bgColor={
                isOpen
                  ? AppStylesV2.background_light_positive
                  : AppStylesV2.background_light_accent
              }
              textColor={
                isOpen
                  ? AppStylesV2.content_positive
                  : AppStylesV2.content_accent
              }
              icon={
                isOpen ? 'dmpSplit-egift-opened' : 'dmpSplit-egift-not_opened'
              }
              text={isOpen ? t('Opened.Status') : t('NotOpened.Status')}
              style={styles.tagStyle}
              iconColor={
                isOpen
                  ? AppStylesV2.content_positive
                  : AppStylesV2.content_accent
              }
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default DigitalGiftLandscapeCard;
