// @flow
import React from 'react';
import styles from './style';
import {View} from 'react-native';
import Text from '../TextV2';
import {useTranslation} from 'react-i18next';
import {Amount} from './components/index';
import IconsV2 from '../IconsV2';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  keyColor?: string,
  valueColor?: string,
  withDiscount?: boolean,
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
    size?: '46' | '42' | '24' | '20' | '18' | '16' | '14' | '12' | '10',
    keyColor?: string,
    rowLength?: number,
  }[],
  columnFormat?: boolean,
  style?: Object,
};
function LabelValue({column = false, ...props}: Props) {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t, i18n} = useTranslation();
  return (
    props.data &&
    props.data
      .filter((val) => !!val)
      .map((val, index) => {
        const textMaxLength = val.rowLength ? val.rowLength : 35;
        const isColumnStyle =
          (props.columnFormat || (val.label + val.value).length) >
          textMaxLength;
        return (
          <View
            {...getTestId(`label-vale-${props.index}-${index}`)}
            key={index}
            style={[
              style.summaryItemRow,
              isColumnStyle && !(typeof val.value === 'function')
                ? style.summaryItemColumn
                : null,
              props?.style,
            ]}>
            <View
              {...getTestId(`label-vale-${props.index}-${index}`)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                columnGap: 2,
              }}>
              {val.icon ? (
                <IconsV2
                  name={val.icon.name}
                  width={val.icon.size}
                  height={val.icon.size}
                  fill={val.icon.fill}
                  style={val.icon.style}
                />
              ) : null}
              {val.label !== 'line' && (
                <Text
                  weight={
                    val.bold ? 'bold' : val?.weight ? val?.weight : 'light'
                  }
                  color={
                    val.keyColor
                      ? val.keyColor
                      : props.keyColor || AppStylesV2.content_paragraph
                  }
                  size={val?.size ? val?.size : '12'}
                  style={{
                    paddingBottom: 5,
                  }}>
                  {val.label}
                </Text>
              )}
            </View>
            {val.type === 'discount' && props.withDiscount ? (
              <Amount
                key={`AmountV2.${index}-${props.index}`}
                index={`${index}-${props.index}`}
                amount={val.value}
                amountSize={val.size ? val.size : '14'}
                amountStyle={{
                  color: props.withDiscount
                    ? val.valueColor
                    : props.valueColor || AppStylesV2.content_heading,
                }}
                currencyStyle={{
                  color: props.withDiscount
                    ? val.valueColor
                    : AppStylesV2.content_heading,
                }}
                currency={val.currency ? val.currency : t('general.sar')}
                currencySize={1}
                isNumberBold={val.amountBold}
                isReversed={i18n.language === 'ar'}
                isDiscount={true}
              />
            ) : val.type === 'amount' ? (
              <Amount
                key={`AmountV2.${index}-${props.index}`}
                index={`${index}-${props.index}`}
                amount={val.value}
                amountSize={val.size ? val.size : '14'}
                amountStyle={{
                  color: props.valueColor || AppStylesV2.content_heading,
                }}
                currencyStyle={{color: AppStylesV2.content_heading}}
                currency={<Text>{t('general.sar')}</Text>}
                currencySize={1}
                isNumberBold={val.amountBold}
                isReversed={true}
              />
            ) : val.type === 'vat' ? (
              <Amount
                key={`AmountV2.${index}-${props.index}`}
                index={`${index}-${props.index}`}
                amount={val.value}
                amountSize={val.size ? val.size : '14'}
                amountStyle={{
                  color: props.valueColor || AppStylesV2.content_heading,
                }}
                currencyStyle={{color: AppStylesV2.content_heading}}
                currency={''}
                currencySize={1}
                isNumberBold={val.amountBold}
              />
            ) : typeof val.value === 'function' ? (
              val.value()
            ) : val.label === 'line' ? null : (
              <Text
                {...getTestId(`label-vale-Text-${props.index}-${index}`)}
                weight={val.bold ? 'bold' : 'regular'}
                color={
                  val.valueColor
                    ? val.valueColor
                    : props.valueColor || AppStylesV2.content_heading
                }
                style={style.textValue}
                size={val?.size ? val?.size : '14'}>
                {val.value}
              </Text>
            )}
            {val.label === 'line' && <View style={style.line} />}
          </View>
        );
      })
  );
}
export default LabelValue;
