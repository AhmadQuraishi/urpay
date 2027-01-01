// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import InputField from '../../components/inputFields/TextInputField';
import {Field, useFormikContext} from 'formik';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from 'urpay/utils';

import {useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import _ from 'lodash';
import style from './style';
import {
  getUserMobile,
  getUserShowingFIrstNameBasedOnLang,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  type: 'form' | 'confirm',
  fullName: string,
  mobile?: string,
  id?: string,
  index: any,
  key?: any,
  style?: Object,
  splitOption?: 'EQUALLY' | 'MANUALLY' | 'PERCENTAGE' | 'SHARES',
  sharValue: number,
  sharePartyId: string,
  removeItem: (mobile: string) => void,
  index: number,
};
export const SplitContactCard = ({sharePartyId = undefined, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {values, setValues, validateFields, setFieldValue} = useFormikContext();
  const userMobile = useSelector(getUserMobile);
  const showingFirstNameBasedOnLang = useSelector(
    getUserShowingFIrstNameBasedOnLang
  );
  const placeHolders = {
    EQUALLY: '0.00',
    MANUALLY: '0.00',
    PERCENTAGE: '0.00',
    SHARES: '0',
  };

  const changeField = (value) => {
    setFieldValue(`participants.${props.mobile}.amount`, value);
  };

  const returnType = () => {
    switch (values.values) {
      case 'EQUALLY':
      case 'MANUALLY':
        return props.currency;
      case 'PERCENTAGE':
        return '%';
      case 'SHARES':
        return t('expenses.shareNumber');
    }
  };
  const validateAmount = (value) => {
    const doubleReg = new RegExp('^(0\\.[1-9]|[1-9][0-9]{0,2}(\\.[1-9])?)$');
    if (!value || Number(value) === 0) {
      return 'Error';
    } else {
      return '';
    }
  };

  return (
    //  main container
    <View
      {...getTestId('View.f4b286e4-2c52-4324-925c-af31af000362' + props.index)}
      style={[
        style.mainItemContainer,
        {borderBottomWidth: props.type === 'form' ? 0.3 : 0},
        props.style,
      ]}>
      {/*Left side Container*/}
      <View
        {...getTestId('View.4582b735-e2fa-492c-8f8b-6206128d0b98')}
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 0,

          alignItems: 'center',
        }}>
        <CircleIconView
          {...getTestId('CircleIconView.b53232ee-6ace-48cf-98a8-ee7bffe46f60')}
          type={'text'}
          bg={Util.Functions.GetNameBgColor(props.fullName)}
          icon={{name: '', color: AppStylesV2.content_inverted}}
          size={50}
          ratio={0.5}
          withUrPayLogo={props.isURPay}
          onPress={() => null}
          label={props.fullName}
        />
        <View
          {...getTestId('View.d776adf1-3de1-493d-a787-6e92f258202f')}
          style={{paddingStart: 7, maxWidth: 170}}>
          <Text
            {...getTestId('Text.d9f35857-99a3-45f6-8473-16a14564483b')}
            size={5}
            weight={'regular'}
            color={AppStylesV2.content_heading}
            numberOfLines={1}>
            {props.mobile === userMobile
              ? `${showingFirstNameBasedOnLang} ${t('expenses.me')}`
              : Util.Functions.returnSplitExpenseDisplayedContactNumber(
                  props.mobile,
                  props.fullName
                )}
          </Text>
          <Text
            {...getTestId('Text.94b6a5c9-01e0-446f-ba2d-9b4a3636a1de')}
            size={3}
            weight={'light'}
            color={AppStylesV2.content_paragraph}>
            {props.mobile}
          </Text>
        </View>
      </View>

      <View
        {...getTestId('View.12c52588-cf4e-4b54-b575-0311d4897c08')}
        style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-end',
        }}>
        <View
          {...getTestId('View.c8c2196f-ecff-4e81-9543-75d6825f2990')}
          style={{minWidth: 90, alignItems: 'flex-end'}}>
          <View
            {...getTestId('View.7e1a3bb2-d172-4b8d-a7d9-9ea1a3aeb20a')}
            style={{flexDirection: 'row', alignItems: 'center', zIndex: 5}}>
            <Text
              {...getTestId('Text.6b964297-6625-4424-9491-2dc58085eabe')}
              size={4}
              color={AppStylesV2.content_paragraph}
              style={{paddingHorizontal: 5}}>
              {returnType()}
            </Text>

            <Field
              {...getTestId('Field.9ac21810-8254-4532-9875-d7876429a90b')}
              type={'number'}
              name={`participants.${props.mobile}.amount`}
              disabled={values.method === 'EQUALLY'}
              component={InputField}
              inputFieldStyle={{
                height: 35,
                minWidth: 50,
              }}
              keyboardType={'decimal-pad'}
              placeholder={placeHolders[`${values.method}`] || '0.00'}
              style={{zIndex: 4}}
              validate={validateAmount}
              showErrorMsg={false}
              fieldFormatter={Util.Functions.HandleChangingAmount}
            />
          </View>
        </View>

        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.24627c82-e91d-45dc-b545-be536d0c7fab'
          )}
          style={{marginLeft: 10}}
          onPress={() => props.removeItem(props.mobile)}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
          <Icon
            {...getTestId('Icon.ada1f9f8-bdf7-42e6-935f-62e88b2fa395')}
            name={'Cancel'}
            width={15}
            height={15}
            fill={AppStylesV2.secondary_yellow}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
