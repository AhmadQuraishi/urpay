// @flow
import React from 'react';
import styles from './labelValue.style';
import {TouchableWithoutFeedback, View} from 'react-native';
import {Amount} from '../Amount';
import {useTranslation} from 'react-i18next';
import getTestId from 'urpay/utils/getTestId';
import Text from '../Text';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {AmountCurrency} from '../AmountCurrency';

type Props = {
  keyColor?: string,
  valueColor?: string,
  withDiscount?: boolean,
  column?: boolean,
  data: {
    label: string,
    value: string | number,
    currency?: string,
    type?: 'amount' | any,
    bold?: boolean,
    column?: boolean,
    amountBold?: boolean,
    discount?: boolean,
    valueColor?: string,
    onPress?: () => void,
  }[],
};
function LabelValue({column = false, ...props}: Props) {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  return (
    props.data &&
    props.data
      .filter((val) => !!val)
      .map((val, index) => {
        const isColumnStyle =
          column != undefined
            ? column
            : (val.label + val.value).length > 35;
        return (
          <View
            {...getTestId(`label-vale-${val.value}-${val.label}-${index}`)}
            key={`label-vale-${index}`}
            style={[
              style.summaryItemRow,
              isColumnStyle && !(typeof val.value === 'function')
                ? style.summaryItemColumn
                : null,
            ]}>
            {val.label !== 'line' && (
              <Text
                style={{paddingEnd: 6}}
                weight={val.bold ? 'bold' : 'light'}
                color={props.keyColor || AppStylesV2.content_paragraph}
                size={5}>
                {val.label}
              </Text>
            )}
            {val.type === 'discount' && props.withDiscount ? (
              <AmountCurrency
                key={`Amount.${index}`}
                index={index}
                currency={val.currency ? val.currency : t('general.sar')}
                amount={val.value}
                amountColor={
                  props.withDiscount ? val.valueColor : props.valueColor
                }
                currencyColor={
                  props.withDiscount
                    ? val.valueColor
                    : AppStylesV2.content_paragraph
                }
                amountSize={'18'}
                currencySize={'16'}
              />
            ) : val.type === 'amount' ? (
              <AmountCurrency
                key={`Amount.${index}`}
                index={index}
                currency={t('general.sar')}
                amount={val.value}
                amountColor={props.valueColor || AppStylesV2.content_heading}
                currencyColor={AppStylesV2.content_paragraph}
                amountSize={'18'}
                currencySize={'16'}
              />
            ) : typeof val.value === 'function' ? (
              val.value()
            ) : val.label === 'line' ? null : (
              <TouchableWithoutFeedback
                {...getTestId(
                  `label-value-${props.testIDsKey || 'main'}-${index}`
                )}
                onPress={() => (val?.onPress ? val?.onPress() : '')}>
                <Text
                  weight={val.bold ? 'bold' : 'light'}
                  size={5}
                  color={val.valueColor ? val.valueColor : props.valueColor}
                  style={style.textValue}>
                  {val.value}
                </Text>
              </TouchableWithoutFeedback>
            )}
            {val.label === 'line' && <View style={style.line} />}
          </View>
        );
      })
  );
}
export default LabelValue;
