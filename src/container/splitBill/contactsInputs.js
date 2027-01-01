// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Animated, View} from 'react-native';
import styles from './style';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from 'urpay/utils';
import Text from '../../components/Text';
import {Amount} from '../../components/Amount';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import {Button_Icon} from '../../components/Button.Icon';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  shakeRef?: any,
  selectedTab: number,
  selectedContacts: any,
  setSelectedContacts: any,
  txnDetails: any,
  values: Object,
  includeMe: boolean,
  isMyContribution?: boolean,
  totalAmt?: number,
  setFieldValue: (fieldName: string, value: string) => void,
  name: string,
  mobile: string,
  img: string,
};
export const SplitBill_ContactsInput = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const profileImgType = props.img ? 'img' : 'text';
  const {t} = useTranslation();
  const evenSplitAmt =
    parseFloat(props.txnAmt) /
    (props.selectedContacts.length + (props.includeMe === true ? 1 : 0));
  const fieldValue = props.values.amt
    ? parseFloat(props.values.amt[props.mobile])
    : 0;

  if (
    props.selectedTab === 0 &&
    props.isMyContribution !== true &&
    fieldValue.toFixed(2) !== evenSplitAmt.toFixed(2)
  ) {
    props.setFieldValue(`amt.${props.mobile}`, evenSplitAmt.toFixed(2));
  }

  //remove item from selected contacts and after re-render removeFields function will remove it from the form
  const removeItem = (mobile: string) => {
    const selectedIndex = props.selectedContacts.indexOf(mobile);
    let copyItem = [...props.selectedContacts];
    copyItem.splice(selectedIndex, 1);
    Util.Functions.LayoutAnimation('easeInEaseOut');
    props.setSelectedContacts(copyItem);
  };

  return (
    <View
      {...getTestId('View.72d86955-d522-4f7b-9170-22faadf81480')}
      style={style.splitBillItemContainer}>
      <View
        {...getTestId('View.38466897-4258-4a78-bdc0-c92e51c97486')}
        style={style.splitBillItemLeft}>
        <CircleIconView
          {...getTestId('CircleIconView.6e7a7ab7-8f5a-4983-ba6f-d0676fb51ea0')}
          type={profileImgType}
          size={40}
          label={props.name}
          icon={{name: props.img, color: AppStylesV2.content_inverted}}
          bg={Util.Functions.GetNameBgColor(props.name)}
        />
        <View
          {...getTestId('View.0d8243d8-043a-48b2-9cef-ce12b59c5922')}
          style={{justifyContent: 'center', marginLeft: 5, maxWidth: 165}}>
          <Text
            {...getTestId('Text.5ac9c634-5c8d-45d9-9f5f-99428e973eb0')}
            size={5}
            weight={'regular'}
            numberOfLines={1}>
            {props.name}
          </Text>
          <Text
            {...getTestId('Text.3f1a1d7c-42c6-4818-bdbd-7ed4f94eba83')}
            size={3}
            weight={'light'}>
            {props.mobile}
          </Text>
        </View>
      </View>
      <View
        {...getTestId('View.c7e075fe-66b1-4381-bebf-9864f9a03493')}
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View
          {...getTestId('View.0f079ca2-170b-44de-b60b-952dffacd967')}
          style={{minWidth: 90, alignItems: 'flex-end'}}>
          {props.isMyContribution === true ? (
            <Animated.View
              {...getTestId(
                'Animated.View.ac7b90d1-c997-4ed0-ae15-f11bc00bd538'
              )}
              style={{
                transform: [
                  {
                    translateX: props.shakeRef.interpolate({
                      inputRange: [0, 0.25, 0.5, 1],
                      outputRange: [0, -20, 20, 0],
                    }),
                  },
                ],
              }}>
              <Amount
                {...getTestId('Amount.c9cf6abe-52b4-435b-b247-e27b82cd8e8a')}
                amountSize={10}
                currencySize={3}
                amountStyle={{
                  color:
                    props.totalAmt > props.txnAmt
                      ? AppStylesV2.content_negative
                      : AppStylesV2.content_heading,
                }}
                currencyStyle={{
                  color:
                    props.totalAmt > props.txnAmt
                      ? AppStylesV2.content_negative
                      : AppStylesV2.content_heading,
                }}
                amount={Util.Functions.MoneyFormat(
                  props.txnAmt - (props.totalAmt || 0)
                )}
                currency={t('general.sar')}
              />
            </Animated.View>
          ) : (
            <>
              <Text
                {...getTestId('Text.1c727be0-f0f4-40b5-8c2a-be49f38256e4')}
                style={style.splitBillItemCurrency}>
                {Util.Constants.CURRENCY}
              </Text>
              <Field
                {...getTestId('Field.44d7b52f-c93a-4cb5-831e-8251f2d3dd7a')}
                name={`amt.${props.mobile}`}
                disabled={props.selectedTab === 0}
                inputFieldStyle={{height: 40, minWidth: 90}}
                component={InputField}
                keyboardType={'numeric'}
                placeholder={'0.00'}
              />
            </>
          )}
        </View>
        {props.isMyContribution === true ? null : (
          <Button_Icon
            icon={'Delete'}
            color={AppStylesV2.content_negative}
            size={15}
            onPress={removeItem.bind(this, props.mobile)}
            style={{marginLeft: 10}}
          />
        )}
      </View>
    </View>
  );
};
