// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {I18nManager, View} from 'react-native';
import Text from 'src/components/TextV2';
import {AmountCurrency} from 'src/components/AmountCurrency';
import {useTranslation} from 'react-i18next';
import {Avatar} from 'src/components/Avatar';
import {useTheme} from 'src/Theme/useTheme';
import {PageSpace} from 'src/components/PageSpace';

type Props = {
  item: {
    icon?: Object,
    topLeftText: string,
    bottomLeftText?: string | {amount: string, currency: string},
    topRightText?: string,
    bottomRightText?: string,
    description?: string,
  },
  isSelected: boolean,
  index: number,
  bottomLeftTextType: 'text' | 'amount',
  bottomRightComp?: () => void,
};
export const ListItem = React.memo(({changeCardColor = false, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {item, isSelected, index, bottomLeftTextType, withChildComponent} =
    props;

  const color = {
    // mainColor:isSelected ? AppStylesV2.content_inverted : AppStylesV2.content_heading,
    // subColor:isSelected ? AppStylesV2.background_light_60 : AppStylesV2.content_paragraph,
    mainColor:
      isSelected && withChildComponent
        ? AppStylesV2.content_inverted
        : AppStylesV2.content_body,
    subColor:
      isSelected && withChildComponent
        ? AppStylesV2.neutrals_50
        : AppStylesV2.content_paragraph,
  };

  return (
    <>
      <View
        {...getTestId('View.ee8ebb3f-ef7f-44e8-82c0-be38e6459d02.' + index)}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          flex: 1,
        }}>
        <View
          {...getTestId('View.0e93aa95-ebe7-44d5-81b9-b5871a1fbd37.' + index)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            flex: 3,
          }}>
          {item.icon?.name && (
            <Avatar
              type={item.icon?.type}
              name={item.icon?.name}
              size={42}
              bgColor={item.icon?.bgColor}
              color={item.icon?.color}
              style={{marginRight: 10}}
              disabled={true}
            />
          )}
          <View
            {...getTestId('View.d5359da1-0c0c-4ba2-ba9d-611d5c85f9a8.' + index)}
            style={{flex: 1}}>
            <Text
              {...getTestId(
                'Text.9c8e7590-6174-4bf8-8576-2664cdceb4f7.' + index
              )}
              size={'16'}
              numberOfLines={1}
              ellipsizeMode={'tail'}
              color={color.mainColor}>
              {item.topLeftText}
            </Text>
            {item.bottomLeftText ? (
              bottomLeftTextType === 'amount' ? (
                <Text
                  {...getTestId(
                    'Text.eb66d1f0-4882-4e84-be25-2a4a21bd1956.' + index
                  )}
                  size={'24'}
                  numberOfLines={1}
                  color={color.subColor}>
                  {item.bottomLeftText?.amount + ' '}
                  <Text
                    {...getTestId(
                      'Text.b60f0aec-a53e-4598-96cb-99b07f2e3b54.' + index
                    )}
                    size={'14'}
                    numberOfLines={1}
                    color={color.subColor}>
                    {item.bottomLeftText?.currency}
                  </Text>
                </Text>
              ) : (
                <Text
                  {...getTestId(
                    'Text.160d964f-3ef4-4d47-ba35-e6414497d713.' + index
                  )}
                  size={'14'}
                  weight={'light'}
                  numberOfLines={1}
                  color={color.subColor}>
                  {item.bottomLeftText}
                </Text>
              )
            ) : null}
            {item.description ? (
              <View
                style={{
                  ...(props.withChildComponent
                    ? {width: 300, alignItems: 'flex-start'}
                    : {}),
                }}>
                {props.withChildComponent ? <PageSpace size={8} /> : null}
                <Text
                  {...getTestId(
                    'Text.57ed56f7-4a50-4dd7-84e2-ba318a5bc974.' + index
                  )}
                  size={'12'}
                  numberOfLines={isSelected ? 100 : 1}
                  ellipsizeMode={'tail'}
                  style={{
                    ...(props.withChildComponent
                      ? {
                          writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
                          textAlign: I18nManager.isRTL ? 'right' : 'left',
                        }
                      : {}),
                  }}
                  color={color.subColor}>
                  {item.description}
                </Text>
              </View>
            ) : undefined}
          </View>
        </View>
        <View
          {...getTestId('View.4a6753d3-e665-4901-b131-e954036d9dc6.' + index)}
          style={{alignItems: 'flex-end', flex: 1}}>
          {item.topRightText && (
            <AmountCurrency
              {...getTestId(
                'AmountCurrency.2535b052-4d22-421e-92ca-95f64e3b114c'
              )}
              key={`AmountCurrency.${index}`}
              index={index}
              amount={item.topRightText}
              currency={t('general.sar')}
              amountColor={color.mainColor}
              currencyColor={color.mainColor}
              currencySize={'12'}
              currencyStyle={{marginBottom: 2}}
              amountSize={'18'}
            />
          )}
          {item.bottomRightText && (
            <Text
              {...getTestId(
                'Text.57ed56f7-4a50-4dd7-84e2-ba318a5bc974.' + index
              )}
              size={'12'}
              numberOfLines={1}
              color={color.subColor}>
              {item.bottomRightText}
            </Text>
          )}
          {props?.bottomRightComp && props?.bottomRightComp(item)}
        </View>
      </View>
      {isSelected && withChildComponent && (
        <View
          style={{
            marginTop: 10,
            borderTopColor: props?.lineColors ?? null,
            borderTopWidth: 1,
            paddingBottom: AppStylesV2.page_padding
          }}>
          {withChildComponent()}
        </View>
      )}
    </>
  );
});
