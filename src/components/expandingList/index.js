// @flow
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import Text from '../TextV2';
import {View, TouchableOpacity, Animated} from 'react-native';
import IconV2 from '../IconsV2';
import styles from './style';
import {Util} from 'urpay/utils';
import {AmountCurrency} from '../AmountCurrency';
import {ListItemCard} from '../ListItemCard';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import languageUtil from 'urpay/utils/languageUtil';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  data: any,
  onExpand: () => void,
  onPress: () => void,
  headerText: string,
  headerSubText: string,
  headerAmount: {amount: string, currency: string},
  style?: any,
  bottomText: {text: string, icon: string, style: any},
  renderdComponent?: () => void,
  listStatus?: string,
};

export const ExpandingList = (props: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const {t, i18n} = useTranslation();
  const [isListExpanded, setExpand] = React.useState(false);
  const moveText = React.useRef(new Animated.Value(0)).current;

  const toggleCard = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setExpand(!isListExpanded);
  };

  const onCardPressed = () => {
    if (props.list.length > 0) {
      toggleCard();
      isListExpanded ? moveTextBottom() : moveTextTop();
      if (typeof props.onExpand === 'function') {
        props.onExpand();
      }
    }
  };
  const moveTextBottom = () => {
    Animated.timing(moveText, {
      toValue: 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };
  const moveTextTop = () => {
    Animated.timing(moveText, {
      toValue: 1,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };
  const backGroundColor = {
    backgroundColor: moveText.interpolate({
      inputRange: [0, 1],
      outputRange: [
        AppStylesV2.background_light,
        AppStylesV2.background_action,
      ],
    }),
  };

  return (
    <View
      {...getTestId('View.7a13e528-1e57-430b-bf19-66d816bb00b3')}
      onPress={onCardPressed}>
      <View
        {...getTestId('View.04561335-b202-421c-a1ca-d5e8e7fce590')}
        style={{
          backgroundColor: AppStylesV2.background_light,
          overflow: 'hidden',
          borderRadius: AppStylesV2.border_radius,
        }}>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.9998e96b-7e74-455d-883c-e861eb637aec'
          )}
          onPress={onCardPressed}>
          {isListExpanded ? (
            <Animated.View
              {...getTestId(
                'Animated.View.e33ceb3c-37fe-4764-9ef6-7fd08aad94d8'
              )}
              style={[style.mainContainer, props.style, backGroundColor]}>
              <View
                {...getTestId('View.71c1ad41-5328-4bde-b98b-c863e78d5538')}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <View
                  {...getTestId('View.29d80e30-e2dc-4db1-89c2-e6d6e7a3f5ef')}
                  style={{
                    backgroundColor: AppStylesV2.background_default,
                    paddingHorizontal: 10,
                    paddingVertical: 7,
                    borderRadius: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text
                    {...getTestId('Text.89807e09-0159-480d-a68b-b5d63109f6c0')}
                    size={'14'}
                    weight={'bold'}
                    color={AppStylesV2.content_heading}
                    numberOfLines={1}>
                    {props?.count}
                  </Text>
                </View>
                <View
                  {...getTestId('View.92d9cc9e-97a3-409a-b157-8fafa8c04f75')}
                  style={{
                    alignItems: 'flex-start',
                    marginLeft: 8,
                  }}>
                  <Text
                    {...getTestId('Text.6ecbacd5-b9aa-4ca5-bf64-55609d3b190c')}
                    size={'14'}
                    color={AppStylesV2.content_inverted}
                    numberOfLines={1}>
                    {props.mainText}
                  </Text>
                  <Text
                    {...getTestId('Text.fbce2250-c2a2-4b8a-9fce-939197912ce0')}
                    size={'12'}
                    weight={'light'}
                    style={{marginTop: 3}}
                    numberOfLines={1}
                    color={AppStylesV2.content_inverted}>
                    {props?.subText}
                  </Text>
                </View>
              </View>
              <View
                {...getTestId('View.814390d8-d068-4a41-8d60-5ff9e9d017ee')}
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                }}>
                {props.headerAmount?.currency && (
                  <AmountCurrency
                    {...getTestId(
                      'AmountCurrency.99bbb180-7bef-42cd-839a-82582f7a7433'
                    )}
                    currency={props.headerAmount?.currency}
                    amount={props.headerAmount?.amount}
                    amountColor={AppStylesV2.content_inverted}
                    currencyColor={AppStylesV2.content_inverted}
                    amountSize={'16'}
                    currencySize={'12'}
                  />
                )}

                <IconV2
                  {...getTestId('IconV2.96ce133a-641e-4be0-a8ce-c62f50b4fece')}
                  name={'UpArrow'}
                  fill={AppStylesV2.content_inverted}
                  height={18}
                  width={18}
                  style={{marginLeft: 10}}
                />
              </View>
            </Animated.View>
          ) : (
            <Animated.View
              {...getTestId(
                'Animated.View.5f7f1269-80c1-4505-852c-dffa84798f57'
              )}
              style={[style.mainContainer, props.style, backGroundColor]}>
              <View
                {...getTestId('View.9994ea9a-1055-492f-ae89-9eb09d5d4f86')}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <View
                  {...getTestId('View.909ad62a-eb50-48c2-99c0-ead3e55e13e7')}
                  style={{
                    backgroundColor: AppStylesV2.background_default,
                    paddingHorizontal: 10,
                    paddingVertical: 7,
                    borderRadius: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text
                    {...getTestId('Text.a47f2214-a7f2-443a-9ac2-0e1f328d5dd5')}
                    size={'14'}
                    weight={'bold'}
                    color={AppStylesV2.content_heading}
                    numberOfLines={1}>
                    {props?.count}
                  </Text>
                </View>
                <View
                  {...getTestId('View.d48e15c0-734e-4117-99b8-2619bc473dc2')}
                  style={{
                    alignItems: 'flex-start',
                    marginLeft: 8,
                  }}>
                  <Text
                    {...getTestId('Text.1688024a-0821-4b94-b4d3-02a5110bb7c2')}
                    size={'14'}
                    color={AppStylesV2.content_heading}
                    numberOfLines={1}>
                    {props.mainText}
                  </Text>
                  <Text
                    {...getTestId('Text.20d6d75d-a423-41c9-849a-115abc6ad3cb')}
                    size={'12'}
                    weight={'light'}
                    style={{marginTop: 3}}
                    numberOfLines={1}
                    color={AppStylesV2.content_paragraph}>
                    {props.subText}
                  </Text>
                </View>
              </View>
              <View
                {...getTestId('View.1f10f9a8-bb21-41a4-94c6-59b1f703cdf7')}
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                }}>
                {props.headerAmount && (
                  <AmountCurrency
                    {...getTestId(
                      'AmountCurrency.33bec3ee-0512-49f2-a0ca-3401a4cf08e0'
                    )}
                    currency={props.headerAmount?.currency}
                    amount={props.headerAmount?.amount}
                    amountColor={AppStylesV2.content_heading}
                    currencyColor={AppStylesV2.content_heading}
                    amountSize={'16'}
                    currencySize={'12'}
                  />
                )}

                <IconV2
                  {...getTestId('IconV2.6e947ea3-45c2-4f1b-b8fc-2d113f9e57db')}
                  name={'DownArrow'}
                  fill={AppStylesV2.content_paragraph}
                  height={18}
                  width={18}
                  style={{marginLeft: 10}}
                />
              </View>
            </Animated.View>
          )}
        </TouchableOpacity>
        {isListExpanded &&
          (props?.renderdComponent ? (
            props?.renderdComponent
          ) : (
            <View {...getTestId('View.9c3492ea-fce3-42f3-81fc-8e1ba01fe4ea')}>
              {props.data?.map((item, index) => {
                const requesterName = languageUtil.translate({
                  ar: item.requesterNameAr,
                  en: item.requesterNameEn,
                });

                const receiverName = languageUtil.translate({
                  ar: item.receiverNameAr,
                  en: item.receiverNameEn,
                });
                const isRequest = props.listStatus === 'Request';

                const icon = (): {name: string, type: string} => {
                  if (isRequest) {
                    if (item.requesterLogo) {
                      return {
                        name: Util.Functions.GetProfileImageURI(
                          item.requesterLogo,
                          'small'
                        ),
                        type: 'img',
                      };
                    }
                    return {name: requesterName, type: 'text'};
                  } else {
                    if (item.receiverLogo) {
                      return {
                        name: Util.Functions.GetProfileImageURI(
                          item.receiverLogo,
                          'small'
                        ),
                        type: 'img',
                      };
                    }
                    return {name: receiverName, type: 'text'};
                  }
                };

                const {name, type} = icon();

                return (
                  <ListItemCard
                    {...getTestId(
                      'ListItemCard.a5a92f51-b25b-4242-b701-851856b7a24e'
                    )}
                    index={index}
                    onPress={props.onPress}
                    icon={{
                      name,
                      bgColor: AppStylesV2.primary,
                      type,
                      size: 42,
                      color: AppStylesV2.content_inverted,
                    }}
                    secondaryIcon={{
                      name: isRequest ? 'ArrowRequest' : 'ArrowSent',
                      type: 'icon',
                      borderColor: AppStylesV2.border_default,
                      color: AppStylesV2.content_inverted,
                    }}
                    mainText={isRequest ? requesterName : receiverName}
                    subText={
                      item.subText ||
                      moment(item.requestDateAndTime).format('DD.MM.YYYY')
                    }
                    amount={{
                      amount: item.amount.value,
                      currency: item.amount.currency,
                    }}
                    style={{
                      backgroundColor: AppStylesV2.background_light,
                      borderRadius: 0,
                      paddingVertical: 17,
                      overflow: 'hidden',
                    }}
                    key={`ExpandingList-${index}`}
                  />
                );
              })}
              {props.bottomText && (
                <TouchableOpacity
                  {...getTestId(
                    'TouchableOpacity.04a6a5c5-748a-454f-95a8-fd8534689dc9'
                  )}
                  style={[
                    props.bottomText.style,
                    {
                      justifyContent: 'center',
                      paddingBottom: 16,
                      flexDirection: 'row',
                    },
                  ]}>
                  <IconV2
                    {...getTestId(
                      'IconV2.5d7ec652-6e85-4bcb-99fa-8c721ef94999'
                    )}
                    name={props.bottomText.icon}
                    height={16}
                    width={16}
                    fill={AppStylesV2.primary}
                  />
                  <Text
                    {...getTestId('Text.835932ec-da70-4d17-b426-814186be9b76')}
                    color={AppStylesV2.content_action}
                    size={'14'}
                    style={{marginLeft: 5}}>
                    {props.bottomText.text}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
      </View>
    </View>
  );
};
