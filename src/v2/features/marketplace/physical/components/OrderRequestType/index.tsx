import React from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useTheme} from 'src/Theme/useTheme';
import style from './styles';
import {type OrderRequestTypeProps, type RequestListProps} from './types';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import Text from 'src/v2/components/atoms/text';
import Avatar from 'src/v2/components/atoms/avatar';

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
              sourceType={'icon'}
              // withSecure={true}
              iconName={icon}
              size={'large'}
              onPress={onPress}
              backgroundColor={iconBgColor}
              textColor={AppStylesV2.content_inverted}
            />
            <View style={styles.textSpacing} />
            <Text
              label={props.label || ''}
              textSize={props.labelSize}
              color={props.contentColor}
              numberOfLines={2}
            />
          </TouchableOpacity>
        </View>
      );
    },
    [
      AppStylesV2.content_inverted,
      styles.cardContainer,
      styles.cardTouchable,
      styles.textSpacing,
    ]
  );

  return (
    <BottomSheet
      ref={props.requestTypeRef}
      overlayStyle={styles.overlayStyle}
      style={styles.sliderContent}
      maxHeight={268}>
      <Text
        label={props.title || t('UrpayStore.Help.Title', 'Request Type')}
        textSize="XXL"
        color={AppStylesV2.content_heading}
      />
      <View style={styles.subHeaderContainer}>
        {props.requestTypes.map((requestType, index) => (
          <View key={index} style={styles.cardWrapper}>
            <RequestListCard
              icon={requestType.icon}
              label={requestType.label}
              iconBgColor={requestType.iconBgColor}
              labelSize={'M'}
              contentColor={AppStylesV2.content_heading}
              onPress={requestType.onPress}
            />
          </View>
        ))}
      </View>
    </BottomSheet>
  );
}

export default OrderRequestType;
