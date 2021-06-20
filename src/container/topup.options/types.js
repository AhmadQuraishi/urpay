// @flow
import * as React from 'react';
import {Platform, View} from 'react-native';
import style from './types.style';
import i18n from '../../i18next/i18n';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
import {useContext} from 'react';
import {TopupOptionsContext} from './index';
import type {TopupOptionsContextType} from './index.type';
import {SetToast} from '../../redux/redux.actions/setToast';
import API from '../../api';
import {useDispatch} from 'react-redux';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';
import {PrivateRoutes} from '../../routes/RoutesList';
import { Util } from "../../util";
type Props = {};
export const TopupOptions_Types = (props: Props) => {
  const TopupOptionsContextState: TopupOptionsContextType =
    useContext(TopupOptionsContext);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const onPress = (id: string) => {
    TopupOptionsContextState.topupOptions.setSelectedTopupOption(id);
  };
  const validationAmount = (func) => {
    console.log('here is what you want ', TopupOptionsContextState);
    if (TopupOptionsContextState?.amt === 0) {
      dispatch(SetToast('Please enter a valid amount', 'danger', false));
      return;
    }
    func();
  };

  return (
    <View style={style.mainContainer}>
      <Card
        onPress={() => dispatch(SetComingSoon(true))}
        style={style.typeContainer}>
        <Icon name={'RajhiLogo'} width={45} height={45} />
        <Text
          size={4}
          weight={'regular'}
          color={AppStyles.base_color_1}
          style={style.typeLabel}>
          My Al Rajhi Account
        </Text>
      </Card>
      <Card
        onPress={onPress.bind(this, topupOptionsList.BANK_TRANSFER)}
        style={style.typeContainer}>
        <Icon
          name={'URPay'}
          width={45}
          height={45}
          fill={AppStyles.primary_color_2}
        />
        <Text
          size={4}
          weight={'regular'}
          color={AppStyles.base_color_1}
          style={style.typeLabel}>
          {t('topUp.bankTransfer')}
        </Text>
      </Card>
      {Platform.OS === 'ios' && (
        <Card
          onPress={() =>
            validationAmount(onPress.bind(this, topupOptionsList.APPLE_PAY))
          }
          style={style.typeContainer}>
          <Icon
            name={'ApplePay'}
            width={45}
            height={45}
            fill={AppStyles.base_color_1}
          />
        </Card>
      )}
      <Card
        onPress={() =>
          validationAmount(onPress.bind(this, topupOptionsList.CARDS))
        }
        style={style.typeContainer}>
        <Icon
          name={'Visa'}
          width={30}
          height={30}
          fill={AppStyles.base_color_1}
        />
        <Icon
          name={'Mastercard'}
          width={30}
          height={30}
          fill={AppStyles.base_color_1}
        />
        <Icon
          name={'MADA'}
          width={30}
          height={30}
          fill={AppStyles.base_color_1}
        />
      </Card>
      <Card
        onPress={onPress.bind(this, topupOptionsList.LOYALTY)}
        style={style.typeContainer}>
        <Icon
          name={'Cashback'}
          width={45}
          height={45}
          fill={AppStyles.primary_color_2}
        />
        <Text
          size={4}
          weight={'regular'}
          color={AppStyles.base_color_1}
          style={style.typeLabel}>
          Loyalty Cashback
        </Text>
      </Card>
      <Card
        onPress={() => dispatch(SetComingSoon(true))}
        style={style.typeContainer}>
        <Icon
          name={'Voucher'}
          width={45}
          height={45}
          fill={AppStyles.primary_color_2}
        />
        <Text
          size={4}
          weight={'regular'}
          color={AppStyles.base_color_1}
          style={style.typeLabel}>
          Voucher
        </Text>
      </Card>
      <Card
        onPress={() => {
          console.log('here is ', PrivateRoutes.REQUEST_MONEY.REQUEST);
          Util.Functions.setNavigation(PrivateRoutes.REQUEST_MONEY.REQUEST);
        }}
        style={style.typeContainer}>
        <Icon
          name={'ArrowDownWithLine'}
          width={45}
          height={45}
          fill={AppStyles.primary_color_2}
        />
        <Text
          size={4}
          weight={'regular'}
          color={AppStyles.base_color_1}
          style={style.typeLabel}>
          Request Money
        </Text>
      </Card>
    </View>
  );
};

export const topupOptionsList = {
  RAJHI_ACCOUNT: 'RAJHI-ACCOUNT',
  BANK_TRANSFER: 'BANK-TRANSFER',
  APPLE_PAY: 'APPLE-PAY',
  CARDS: 'CARDS',
  LOYALTY: 'LOYALTY',
  VOUCHER: 'VOUCHER',
  REQUEST_MONEY: 'REQUEST_MONEY',
};
