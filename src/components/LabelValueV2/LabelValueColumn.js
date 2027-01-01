import React from 'react';
import styles from './style';
import {View} from 'react-native';
import Text from '../TextV2';
import {useTranslation} from 'react-i18next';
import ButtonV2 from '../ButtonV2';
import IconsV2 from '../IconsV2';
import getTestId from 'urpay/utils/getTestId';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import type {
  TextStyle,
} from 'react-native/Libraries/StyleSheet/StyleSheet';

type Props = {
  keyColor?: string,
  valueColor?: string,
  data: {
    label: string,
    labelStyle?:TextStyle,
    value: string | number,
    currency?: string,
    type?: 'amount' | any,
    bold?: boolean,
    valueColor?: string,
    rightBtn?: any,
    valueIcon: any,
    amountSize: string,
    offers?: { label: string, labelColor: string }[],
    renderRightComponent?: ()=>React.Node
  }[],
  errorCode: String;
};

function LabelValueColumn(props: Props) {

  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();

  return (
    props.data &&
    props.data
      .filter((val) => !!val)
      .map((val, index) => {
        return (
          <View {...getTestId(`label-${index}`)} key={index} style={[style.summaryItemRow]}>
            <View style={style.summaryItemLabelValueColumn}>
              {val.label !== 'line' && (
                <Text
                  weight={val.bold ? 'bold' : 'regular'}
                  color={props.keyColor || AppStylesV2.content_paragraph}
                  style={[{marginBottom:4},val?.labelStyle]}
                  size={'10'}>
                  {val.label}
                </Text>
              )}
              <View
                {...getTestId(`View-label-${index}`)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingTop: 4,
                }}>
                {val.valueIcon && (
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      backgroundColor: AppStylesV2.background_negative,
                      borderRadius: 20,
                      marginRight: 5,
                    }}
                  />
                )}
                {val.type === 'amount' ? (
                  <View>
                    <View     {...getTestId(`View-label-amount-${index}`)} style={[style.mainContainer]}>
                      <Text
                        {...getTestId(`amount-label-${index}`)}
                        weight={val.bold ? 'bold' : 'regular'}
                        size={val.amountSize || '14'}
                        color={
                          val.valueColor
                            ? val.valueColor
                            : AppStylesV2.content_heading
                        }>
                        <Text
                        {...getTestId(`amount-label-${index}`)}
                        weight={val.bold ? 'bold' : 'regular'}
                        size={val.amountSize || '14'}
                        color={
                          val.valueColor
                            ? val.valueColor
                            : AppStylesV2.content_heading
                        }>
                        {val.currency ? val.currency : t('general.sar')}
                      </Text>
                      <Text
                        {...getTestId(`amount-label-${index}`)}
                        weight={val.bold ? 'bold' : 'regular'}
                        size={val.amountSize || '14'}
                        color={
                          val.valueColor
                            ? val.valueColor
                            : AppStylesV2.content_heading
                        }>
                         {val.value}
                      </Text>
                      </Text>
                      {val.offers?.map(offer => {
                        return <View
                          style={{display: 'flex', flexDirection: 'row', marginTop: 8, alignItems: 'center'}}>
                          <IconsV2 name={offer.icon} style={{marginRight: 4}} fill={offer.fill}/>
                          <Text color={offer.labelColor} size={12} weight={400}>{offer.label}</Text>
                        </View>;
                      })}

                    </View>

                    {Boolean(props.errorCode ===
                        'BusinessErrTransactionSendAmountcannotbeZero' && val.label === t('IntTransfer.Confirmation.4')) &&
                      <View
                        style={{
                          marginTop: 13,
                          display: 'flex',
                          flexDirection: 'row',
                          width: '100%',
                          alignItems: 'center',
                        }}>
                        <IconsV2 name={'info-circle-i'} height={18} width={18} />
                        <Text
                          style={{marginLeft: 7}}
                          align={'left'}
                          weight={'regular'}
                          size={'10'}
                          color={AppStylesV2.content_negative}>
                          {t('IntTranfer.Field.ErrorHint4')}
                        </Text>
                      </View>}
                  </View>
                ) : (
                  <Text
                    {...getTestId(`label-value-${index}`)}
                    weight={val.bold ? 'bold' : 'regular'}
                    color={val.valueColor ? val.valueColor : props.valueColor || AppStylesV2.content_heading}
                    style={style.textValueColumn}
                    size={'14'}>
                    {val.value}
                  </Text>
                )}
              </View>
            </View>
            {val.rightBtn && (
              <ButtonV2
                index={index}
                label={val.rightBtn?.label}
                type={'secondary'}
                size={'small'}
                icon={val.rightBtn?.icon}
                action={val.rightBtn?.action}
                {...val.rightBtn}
              />
            )}
            {val?.renderRightComponent?.()}
            {val.label === 'line' && <View style={style.line}/>}
          </View>
        );
      })
  );
}

export default LabelValueColumn;
