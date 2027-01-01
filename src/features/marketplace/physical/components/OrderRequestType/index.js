// @flow
import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {Avatar} from 'src/components/Avatar';
import TextV2 from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import style from './styles';
import { type OrderRequestTypeProps, type RequestListProps} from './types';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';

function OrderRequestType(props: OrderRequestTypeProps) {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const RequestListCard = React.useCallback(
    ({icon, iconBgColor, onPress, ...props}: RequestListProps) => {
      return (
        <View style={styles.cardContainer}>
          <TouchableOpacity style={styles.cardTouchable} onPress={onPress}>
            <Avatar
              type={'icon'}
              withSecure={true}
              name={icon}
              size={42}
              onPress={onPress}
              bgColor={iconBgColor}
              color={AppStylesV2.content_inverted}
            />
            <View style={styles.textSpacing} />
            <TextV2
              color={props.contentColor}
              numberOfLines={2}
              size={props.labelSize}
              align={'center'}>
              {props.label}
            </TextV2>
          </TouchableOpacity>
        </View>
      );
    },
    [
      AppStylesV2.content_inverted,
      styles.cardContainer,
      styles.cardTouchable,
      styles.textSpacing,
    ],
  );

  return (
    <SliderModalV2
      ref={props.requestTypeRef}
      headerLineColor={AppStylesV2.background_accent + '4D'}
      headerLineWidth={80}
      headerLineHeight={4}
      overlayStyle={styles.overlayStyle}
      style={styles.sliderContent}
      backgroundColor={AppStylesV2.background_light}
      maxHeight={268}>
      <TextV2
        size={'24'}
        weight={'510'}
        align={'center'}
        color={AppStylesV2.content_heading}
        style={styles.popupTitle}>
        {props.title || t('UrpayStore.Help.Title', 'Request Type')}
      </TextV2>

      <View style={styles.subHeaderContainer}>
        {props.requestTypes.map((requestType, index) => (
          <View key={index} style={styles.cardWrapper}>
            <RequestListCard
              icon={requestType.icon}
              label={requestType.label}
              iconBgColor={requestType.iconBgColor}
              labelSize={14}
              contentColor={AppStylesV2.content_heading}
              onPress={requestType.onPress}
            />
          </View>
        ))}
      </View>
    </SliderModalV2>
  );
}

export default OrderRequestType;
