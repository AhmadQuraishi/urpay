// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import styles from './style';
import Text from '../Text';
import Button from '../ButtonV2';
import {Util} from 'urpay/utils';
import {CircleIconView} from '../CircleIconView';
import Card from '../Card';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Button_Icon} from '../Button.Icon';
import {useTranslation} from 'react-i18next';
import Icon from '../IconsV2';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export type ContactItemPropsType = {
  id: string,
  name: string,
  /**
   * WE STOPPED using this component for all beneficiary types.
   * We are using a specific one "sendMoneyItem" on sendMoney container for beneficiaries
   * **/
  type: 'mobile' | 'sadad',
  secondRow?: string,
  isDisabled: boolean,
  img?: string,
  isUrPay: boolean,
  onPress?: () => void,
  onLayout?: (width: number) => void,
  children?: React.Node,
  withBottomMargin?: boolean,
  withHorizontalPadding?: boolean,
  status?: string,
  onOptionPress?: () => void,
  icon2: any,
};

export const SendMoney_Item = React.memo((props: ContactItemPropsType) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const [cardWidth, setCardWidth] = React.useState(0);
  const {t} = useTranslation();
  const invite = () => {
    AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.APP_LINK)
      .then((val) => {
        Util.Functions.Share(val);
      })
      .catch((e) => {});
  };

  const getCardSize = ({nativeEvent}) => {
    setCardWidth(nativeEvent.layout.width);
    if (typeof props.onLayout === 'function') {
      props.onLayout(nativeEvent.layout.width);
    }
  };

  const onPressAction = () => {
    props.onPress();
  };

  return (
    <>
      <Card
        index={props.index}
        style={{
          opacity: props.isDisabled ? 0.5 : 1,
          flexDirection: 'column',
          paddingVertical: 15,
          paddingHorizontal:
            props.withHorizontalPadding === false
              ? 0
              : AppStylesV2.page_padding,
          marginBottom:
            props.withBottomMargin === false ? 0 : AppStylesV2.page_padding,
        }}>
        <TouchableOpacity
          onPress={onPressAction}
          style={style.item}
          onLayout={getCardSize}>
          <CircleIconView
            {...props.icon2}
            type={props.img ? 'img' : 'text'}
            icon={
              props.img
                ? {name: props.img}
                : {color: AppStylesV2.content_inverted}
            }
            size={40}
            bg={Util.Functions.GetNameBgColor(props.name)}
            label={props.name}
            withUrPayLogo={props.isUrPay}
          />
          <View style={style.item_name}>
            <Text
              {...getTestId(`name-${props.index}`)}
              size={5}
              numberOfLines={1}
              weight={'regular'}
              style={{color: AppStylesV2.content_heading}}>
              {props.name}
            </Text>
            {props.secondRow ? (
              <Text
                size={3}
                weight={'light'}
                style={{color: AppStylesV2.content_paragraph}}>
                {props.secondRow}
              </Text>
            ) : null}
          </View>
          <View style={style.item_leftIconsContainer}>
            {props.isUrPay === true && (
              <View
                style={{
                  flexDirection: 'row',
                  width: 30,
                  height: 30,
                  alignItems: 'center',
                }}>
                <Icon
                  name={'URPayLogo'}
                  width={30}
                  height={30}
                  fill={AppStylesV2.content_action}
                />
              </View>
            )}
            {props.isUrPay === false && props.type === 'mobile' && (
              <Button
                index={props.index}
                label={t('musand.invite')}
                action={invite}
                type={'transparent'}
                textColor={AppStylesV2.content_secondary}
                style={style.actionButt}
              />
            )}
            {props.type === 'sadad' && (
              <Button_Icon
                icon={'DownArrow'}
                color={AppStylesV2.content_secondary}
                size={20}
                onPress={props.onPress}
              />
            )}
          </View>
        </TouchableOpacity>
        {props.children}
      </Card>
    </>
  );
});
