// @flow
import * as React from 'react';
import {View} from 'react-native';
import Button from '../../ButtonV2';
import Text from '../../TextV2';
import {Avatar} from '../../Avatar';
import {PageSpace} from '../../PageSpace/pageSpace';
import LinearGradient from 'react-native-linear-gradient';
import style from './style';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  logoDetails: {type: string, name: string, bgColor: string, color: string},
  title: string,
  subTitle: string,
  rightText: string,
  leftBtn: {label: string, action: () => {}},
  rightBtn: {label: string, action: () => {}},
};
export const ActiveOrderCard = (props: Props) => {
  const {AppStylesV2} = useTheme();

  return (
    <LinearGradient
      {...getTestId('activeOrderCard')}
      colors={AppStylesV2.gradiant_color_1}
      style={style.gradientContainer}>
      <View style={style.topSection}>
        <Avatar
          name={props.logoDetails?.name}
          bgColor={props.logoDetails?.bgColor}
          color={props.logoDetails?.color}
          type={props.logoDetails?.type}
          size={42}
          handleError={true}
        />
        <PageSpace size={8} isHorizontal={true} />
        <View style={style.textContainer}>
          <View style={style.firstRow}>
            <Text
              size={'16'}
              style={{
                marginBottom: 4,
                width: '75%',
              }}
              numberOfLines={1}
              color={AppStylesV2.content_inverted}>
              {props.title}
            </Text>
            <Text size={'12'} color={AppStylesV2.content_inverted}>
              {props.rightText}
            </Text>
          </View>
          <Text
            size={'12'}
            weight={'light'}
            color={AppStylesV2.background_light_60}>
            {props.subTitle}
          </Text>
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 4,
        }}>
        <Button
          label={props.leftBtn?.label}
          action={props.leftBtn?.action}
          size={'medium'}
          type={'secondary'}
          containerStyle={{width: '49%'}}
          //style={{height: 40}}
        />
        <Button
          label={props.rightBtn?.label}
          action={props.rightBtn?.action}
          size={'medium'}
          containerStyle={{width: '49%'}}
          style={{minHeight: 34}}
        />
      </View>
    </LinearGradient>
  );
};
