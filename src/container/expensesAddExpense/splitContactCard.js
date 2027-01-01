// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import InputField from '../../components/inputFields/TextInputField';
import {Field} from 'formik';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from 'urpay/utils';
import {useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import _ from 'lodash';
import {
  getUserMobile,
  getUserShowingFIrstNameBasedOnLang,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  type: 'form' | 'confirm',
  name: string,
  mobile?: string,
  id?: string,
  index: any,
  key?: any,
  style?: Object,
  splitOption?: string,
  showRemoveOption?: boolean,
  SplittingMethod?: 'EQUALLY' | 'MANUALLY' | 'PERCENTAGE' | 'SHARES',
  sharValue: number,
  sharePartyId: string,
};
export const SplitContactCard = ({type = 'form', showRemoveOption = false, sharePartyId = undefined, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const userMobile = useSelector(getUserMobile);
  const showingFirstNameBasedOnLang = useSelector(
    getUserShowingFIrstNameBasedOnLang
  );
  const placeHolders = {
    evenly: '0.00',
    custom: '0.00',
    percent: '0.00',
    share: '0',
  };

  React.useEffect(() => {
    if (type == 'form') {
      calculateShares();
    }
  }, [props.splitContacts?.length]);

  React.useEffect(() => {
    if (type == 'form') {
      if (props.splitOption !== 'EQUALLY') {
        reset();
      } else {
        calculateShares();
      }
    }
  }, [props.splitOption]);

  const returnShare = () => {
    switch (props.splitOption) {
      case 'EQUALLY':
      case 'MANUALLY':
        return null;
      case 'PERCENTAGE':
        return t('expenses.percentage', {percentage: props.sharValue});
      case 'SHARES':
        return t('expenses.shareValue', {count: props.sharValue});
    }
  };

  const reset = () => {
    let fieldValue;
    switch (props.splitOption) {
      case 'EQUALLY':
        fieldValue = parseFloat(
          Number(multiStepContext.contextData.expenseDetails.expenseAmount) /
            multiStepContext.contextData.splitContacts.length
        ).toFixed(2);
        if (props.index === 0) {
          const remainingAmt =
            multiStepContext.contextData.expenseDetails.expenseAmount -
            Number(fieldValue) *
              multiStepContext.contextData.splitContacts.length;
          const totalAmt = (Number(fieldValue) + remainingAmt).toFixed(2);
          props.setFieldValue(`amount.${props.id}`, totalAmt);
        } else {
          props.setFieldValue(`amount.${props.id}`, fieldValue);
        }
        break;
      case 'MANUALLY':
        if (multiStepContext.getExpenseSplitRef()?.type === 'MANUALLY') {
          props.setFieldValue(
            `amount.${props.id}`,
            multiStepContext.getExpenseSplitRef().array[props.id]
          );
        } else {
          fieldValue = parseFloat(
            Number(multiStepContext.contextData.expenseDetails.expenseAmount) /
              multiStepContext.contextData.splitContacts.length
          ).toFixed(2);
          if (Number(props.values[props.id]) === 0) {
            props.setFieldValue(`amount.${props.id}`, '');
          } else {
            props.setFieldValue(`amount.${props.id}`, fieldValue);
          }
        }
        break;
      case 'PERCENTAGE':
        if (multiStepContext.getExpenseSplitRef()?.type === 'PERCENTAGE') {
          props.setFieldValue(
            `amount.${props.id}`,
            multiStepContext.getExpenseSplitRef().array[props.id]
          );
        } else {
          fieldValue = parseFloat(
            100 / multiStepContext.contextData.splitContacts.length
          ).toFixed(2);
          if (props.index === 0) {
            const remainingPercentage =
              100 -
              Number(fieldValue) *
                multiStepContext.contextData.splitContacts.length;
            const totalPercentage = (
              Number(fieldValue) + remainingPercentage
            ).toFixed(2);
            props.setFieldValue(`amount.${props.id}`, totalPercentage);
          } else {
            if (Number(props.values[props.id]) === 0) {
              props.setFieldValue(`amount.${props.id}`, '');
            } else {
              props.setFieldValue(`amount.${props.id}`, fieldValue);
            }
          }
        }
        break;
      case 'SHARES':
        if (multiStepContext.getExpenseSplitRef()?.type === 'SHARES') {
          props.setFieldValue(
            `amount.${props.id}`,
            multiStepContext.getExpenseSplitRef().array[props.id]
          );
        } else {
          props.setFieldValue(`amount.${props.id}`, '1');
        }
        break;
      default:
        break;
    }
  };

  const calculateShares = () => {
    let fieldValue;
    switch (props.splitOption) {
      case 'EQUALLY':
        fieldValue = parseFloat(
          Number(multiStepContext.contextData.expenseDetails.expenseAmount) /
            multiStepContext.contextData.splitContacts.length
        ).toFixed(2);

        if (props.index === 0) {
          const remainingAmt =
            multiStepContext.contextData.expenseDetails.expenseAmount -
            Number(fieldValue) *
              multiStepContext.contextData.splitContacts.length;
          const totalAmt = (Number(fieldValue) + remainingAmt).toFixed(2);

          props.setFieldValue(`amount.${props.id}`, totalAmt);
        } else {
          props.setFieldValue(`amount.${props.mobile}`, fieldValue);
        }
        break;

      case 'PERCENTAGE':
        fieldValue = parseFloat(
          100 / multiStepContext.contextData.splitContacts.length
        ).toFixed(2);
        if (props.index === 0) {
          const remainingPercentage =
            100 -
            Number(fieldValue) *
              multiStepContext.contextData.splitContacts.length;
          const totalPercentage = (
            Number(fieldValue) + remainingPercentage
          ).toFixed(2);
          props.setFieldValue(`amount.${props.id}`, totalPercentage);
        } else {
          if (Number(props.values[props.id]) === 0) {
            props.setFieldValue(`amount.${props.id}`, '');
          } else {
            props.setFieldValue(`amount.${props.id}`, fieldValue);
          }
        }
      case 'SHARES':
        props.setFieldValue(`amount.${props.id}`, props.values[props.id]);
        break;
      case 'MANUALLY':
      default:
        break;
    }
  };

  return (
    //  main container
    <View
      {...getTestId('View.5e5c995f-7f90-4bf9-a3cd-71bb34752249')}
      style={[
        {
          flex: 1,
          flexDirection: 'row',
          marginVertical: 7.5,
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 10,
          borderBottomColor: AppStylesV2.border_default,
          borderBottomWidth: type === 'form' ? 0.3 : 0,
        },
        props.style,
      ]}>
      {/*Left side Container*/}
      <View
        {...getTestId('View.cb99db21-3dc7-4c2b-af9d-65ecdd83280f')}
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 0,

          alignItems: 'center',
        }}>
        <CircleIconView
          {...getTestId('CircleIconView.e67fafe5-7059-415e-bf58-24dd14de572c')}
          type={'text'}
          bg={Util.Functions.GetNameBgColor(props.name)}
          icon={{name: '', color: AppStylesV2.content_inverted}}
          size={50}
          ratio={0.5}
          withUrPayLogo={sharePartyId !== undefined}
          onPress={() => null}
          label={props.name}
        />
        <View
          {...getTestId('View.b744065e-c1da-4caa-a1b6-4414a48553fd')}
          style={{paddingStart: 7, maxWidth: 170}}>
          <Text
            {...getTestId('Text.829d9009-ef2e-4a9c-9d84-81f2f89aebe6')}
            size={5}
            weight={'regular'}
            color={AppStylesV2.content_heading}
            numberOfLines={1}>
            {props.mobile === userMobile
              ? `${showingFirstNameBasedOnLang} ${t('expenses.me')}`
              : Util.Functions.returnSplitExpenseDisplayedContactNumber(
                  props.mobile,
                  props.name
                )}
          </Text>
          <Text
            {...getTestId('Text.93a8699d-a6e6-496d-8239-292115dd18e2')}
            size={3}
            weight={'light'}
            color={AppStylesV2.content_paragraph}>
            {props.mobile}
          </Text>
        </View>
      </View>
      {/*Right side container*/}
      <View
        {...getTestId('View.bfe03acf-b3dd-4392-89b7-104e327bb20d')}
        style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-end',
        }}>
        {type === 'form' ? (
          <View
            {...getTestId('View.be2fd8e5-67a2-4455-b631-85c0874d9181')}
            style={{minWidth: 90, alignItems: 'flex-end'}}>
            <View
              {...getTestId('View.ac05d3fd-0d84-4ee1-b5cd-cc393e741f39')}
              style={{flexDirection: 'row', alignItems: 'center', zIndex: 5}}>
              {(props.splitOption === 'EQUALLY' ||
                props.splitOption === 'MANUALLY') && (
                <Text
                  {...getTestId('Text.a5134005-8bfc-4f49-92b4-0fbf7e3b24eb')}
                  size={4}
                  color={AppStylesV2.content_paragraph}
                  style={{paddingHorizontal: 5}}>
                  {props.currency}
                </Text>
              )}
              {props.splitOption === 'PERCENTAGE' && (
                <Text
                  {...getTestId('Text.1ceb2700-600f-485d-9227-52ad1b521ae2')}
                  size={4}
                  color={AppStylesV2.content_paragraph}
                  style={{paddingHorizontal: 5}}>
                  {'%'}
                </Text>
              )}
              {props.splitOption === 'SHARES' && (
                <Text
                  {...getTestId('Text.bfc7f7a8-48aa-42e3-bde8-6010bd5be9e3')}
                  size={4}
                  color={AppStylesV2.content_paragraph}
                  style={{paddingHorizontal: 5}}>
                  {t('expenses.shareNumber')}
                </Text>
              )}
              <Field
                {...getTestId('Field.c862dab8-f0e4-4140-834b-5216f02733f2')}
                type={'number'}
                name={`amount.${props.id}`}
                disabled={props.splitOption === 'EQUALLY'}
                component={InputField}
                inputFieldStyle={{
                  height: 35,
                  minWidth: 50,
                }}
                keyboardType={'decimal-pad'}
                placeholder={placeHolders[`${props.splitOption}`] || '0.00'}
                style={{zIndex: 4}}
                validate={props.validateFields}
                showErrorMsg={false}
                fieldFormatter={Util.Functions.HandleChangingAmount}
              />
            </View>
          </View>
        ) : (
          <View
            {...getTestId('View.03ecf68d-0e81-4100-af02-6db3277c4a05')}
            style={{minWidth: 150, alignItems: 'flex-end'}}>
            <View
              {...getTestId('View.dff5fe35-05f1-4b74-90d4-e687f8ea16de')}
              style={{flexDirection: 'row', alignItems: 'center', zIndex: 5}}>
              <Text
                {...getTestId('Text.29e3c0ac-b76d-42ab-9174-8c400ad715bc')}
                size={5}>
                {returnShare()} {'  '}
              </Text>
              <Text
                {...getTestId('Text.15a65eca-25ac-4007-bf6c-8b32f6e36b9c')}
                size={4}
                weight={'light'}
                //color={AppStylesV2.content_paragraph}
                style={{paddingHorizontal: 5}}>
                {props.currency}
              </Text>
              <Text
                {...getTestId('Text.69c986c4-bc8d-4492-b23f-e40dc010bbdd')}
                size={6}
                weight={'bold'}>
                {Util.Functions.MoneyFormat(props.amount)}
              </Text>
            </View>
            {props.status && typeof props.status.action !== 'function' ? (
              <Text
                {...getTestId('Text.7aae7069-91a0-45be-b083-0773783caad9')}
                color={props.status.color}
                size={3}>
                {props.status.text}
              </Text>
            ) : (
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.59789e8b-405c-482c-8740-4bbe7ff5daaf'
                )}
                style={{marginLeft: 2}}
                onPress={props.status.action.bind(this, props.id)}>
                <Text
                  {...getTestId('Text.0cdd1098-3708-4490-95ba-e9066591d377')}
                  size={3}
                  weight={'bold'}
                  style={{color: AppStylesV2.secondary_yellow}}>
                  {props.status.text}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        {showRemoveOption && (
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.6430342c-9d67-4611-a00d-2e8ac676c20c'
            )}
            style={{marginLeft: 10}}
            onPress={props.action.bind(this, {
              mobile: props.id,
              setFieldValue: props.setFieldValue,
              values: props.values,
            })}
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
            <Icon
              {...getTestId('Icon.4cf0e1c4-5704-4ab2-9723-5fc30044d560')}
              name={'Cancel'}
              width={15}
              height={15}
              fill={AppStylesV2.secondary_yellow}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
