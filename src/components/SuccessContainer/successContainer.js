// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import styles from './successContainer.style';
import Card from '../Card';
import Text from '../Text';
import {Util} from 'urpay/utils';
import LottieView from '../LottieView';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  iconName: string,
  iconSize: {width: number, height: number},
  message: string,
  style?: any,
  date?: string,
};
const SuccessContainer = ({iconName = 'Animation_Payment_Success', iconSize = {width: 200, height: 200}, ...props}: Props): React.Node => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  return (
    <Card style={[style.mainContainer, props.style]}>
      <LottieView
        name={iconName}
        style={{width: iconSize.width, height: iconSize.height}}
      />
      <View
        {...getTestId('View.48ca7207-f6c2-41c1-8557-7572f63cb9ae')}
        style={style.messageContainer}>
        <Text
          {...getTestId('Text.bb9f1acf-8fb4-4e21-8209-ef2fca54c6d8')}
          size={9}
          weight={'regular'}
          style={{color: AppStylesV2.content_body, textAlign: 'center'}}>
          {props.message}
        </Text>
        <Text
          {...getTestId('Text.6b77bd7d-deb9-4c62-b937-c01dabe32d42')}
          size={6}
          weight={'light'}
          style={[style.dateTimeText]}>
          {props.date !== undefined
            ? props.date
            : Util.Functions.DateTimeFormat(new Date(), true)}
        </Text>
      </View>
      {props.children}
    </Card>
  );
};
export default SuccessContainer;
