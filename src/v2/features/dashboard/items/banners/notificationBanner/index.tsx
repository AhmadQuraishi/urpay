// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, Animated} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import useController from './controller';
import DashboardItemView from 'src/features/dashboard/components/templates/dashboardItem';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import Button from 'src/v2/components/atoms/button';
import Card from 'src/v2/components/atoms/card';

const NotificationBanner = () => {
  const {width, isNotificationAlertShowing, animationRef, dismiss, enable} =
    useController();
  const style = useStyle(styles);

  if (!isNotificationAlertShowing) {
    return null;
  }

  const animationStyle = {
    opacity: animationRef.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    }),
    transform: [
      {
        translateX: animationRef.interpolate({
          inputRange: [0, 1],
          outputRange: [-width, 0],
        }),
      },
    ],
  };

  return (
    <DashboardItemView >
      <Animated.View style={animationStyle}>
        <View  style={style.container}>
          <Icon
            name={'RevampBell'}
            fill={style.mainColor}
            width={17}
            height={17}
          />
          <View style={style.titleButtonContainer}>
            <Text
              label={{key: 'neopDashboard.TurnOn.Hint'}}
              textSize="S"
              numberOfLines={2}
              style={style.textStyle}
              color={style.mainColor}
            />
            <Button
              type="primary_default"
              appearance="input_field_button"
              onPress={enable}
              label={{key: 'TurnOn.Button'}}
            />
          </View>

          <TouchableOpacity onPress={dismiss} style={style.closeIcon}>
            <Icon
              name={'Cancel'}
              fill={style.mainColor}
              width={16}
              height={16}
            />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </DashboardItemView>
  );
};

export default React.memo(NotificationBanner);
