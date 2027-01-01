// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Animated} from 'react-native';
import styles from './style';
import Text from '../Text';
import {ActivityIndicator} from '../ActivityIndicator';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  isShowing: boolean,
};
export const ContactsList_SyncingContacts = (props: Props) => {
  const {t} = useTranslation();
  const style = useStyle(styles);
  const compHeight = React.useRef(60).current;
  const animationRef = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    //animate showing and hiding component;
    Animated.timing(animationRef, {
      toValue: props.isShowing === true ? 1 : 0,
      duration: 150,
      useNativeDriver: true,
    }).start();
  }, [props.isShowing]);

  return (
    <Animated.View
      {...getTestId('Animated.View.540c4e68-09dc-480b-aaab-b79278279cfa')}
      style={[
        style.syncingContactsContainer,
        {
          height: compHeight,
          transform: [
            {
              translateY: animationRef.interpolate({
                inputRange: [0, 1],
                outputRange: [compHeight, 0],
              }),
            },
          ],
        },
      ]}>
      <Text
        {...getTestId('Text.6cec2d57-d96d-46ea-bd1d-14927836b511')}
        size={2}
        weight={'light'}
        style={{marginRight: 5}}>
        {t('sendMoney.syncingContacts')}
      </Text>
      <ActivityIndicator
        {...getTestId('ActivityIndicator.1f569a83-1ea8-4803-bf0e-c03702226ed1')}
      />
    </Animated.View>
  );
};
