// @flow

import React from 'react';
import {View} from 'react-native';

import {Util} from 'src/util';
import Card from '../../CardV2';
import Text from '../../TextV2';
import styles from './style';
import getTestId from 'urpay/utils/getTestId';
import FastImage from 'react-native-fast-image';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  backgroundColor: string,
  action?: () => {},
  blurredSection?: {label: string, value: string},
  withBgImg: boolean,
  cardBGImg: any,
  index: number,
};

const BankCard = (props: Props) => {
  const style = useStyle(styles);
  if (props.withBgImg) {
    return (
      <View
        {...getTestId('bankCard.data.' + props.index)}
        style={{
          height:
            props.height || Util.Functions.GetDeviceDimensions().height * 0.59,
          width:
            props.width || Util.Functions.GetDeviceDimensions().width * 0.68, //'100%',
          overflow: 'hidden',
        }}>
        <View style={style.squircleView2}>
          <FastImage
            source={{uri: props.cardBGImg}}
            style={[style.imgStyle]}
            resizeMode={'contain'}
          />
        </View>
        <CardDetails {...props} />
      </View>
    );
  }

  return (
    <Card
      index={props.index}
      key={`Card.${props.index}`}
      backgroundColor={props.backgroundColor}
      style={{
        height:
          props.height || Util.Functions.GetDeviceDimensions().height * 0.19,
        width: props.width || Util.Functions.GetDeviceDimensions().width * 0.68, //'100%',
        overflow: 'hidden',
        paddingVertical: 0,
        paddingHorizontal: 0,
      }}>
      <View style={style.darkCircleView} />
      <CardDetails {...props} />
    </Card>
  );
};

const CardDetails = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <View style={style.mainContainer}>
      <View style={style.blurredStyle}>
        <View>
          <Text
            {...getTestId(
              'Text.4c6a-46c0-43e81c640a4fa73e73e9-8ef6.' + props.index
            )}
            color={AppStylesV2.content_inverted}
            style={{textAlign: 'start'}}
            size={'10'}>
            {props?.blurredSection?.label}
          </Text>
          <Text
            {...getTestId(
              'Text.4c6a-46c0-8ef6-43e81c640a4fa73e73e9.' + props.index
            )}
            color={AppStylesV2.content_inverted}
            size={'16'}
            style={{marginTop: 2, textAlign: 'start'}}>
            {props?.blurredSection?.value}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default BankCard;
