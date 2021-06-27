// @flow
import * as React from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import style from './accounts.style';
import {CardsSlider} from '../../components/Cards.Slider';
import {Card_Main_Container} from '../../components/Card.Main.Container';
import Button from '../../components/Button';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {Util} from '../../util';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
type Props = {
  topupRef: *,
};
export const Dashboard_Accounts = (props: Props) => {
  const navigation = useNavigation();
  const reduxState: ReducerTypes = useSelector((state) => state);
  const {t} = useTranslation();
  const addMoney = () => {
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
  };

  const sendMoney = () => {
    navigation.push(PrivateRoutes.DASHBOARD.SEND_MONEY);
  };

  const cardContent = (index: number): * => {
    return (
      <View style={style.cardContent}>
        <View style={style.cardContentContainer}>
          <Button
            label={t('dashboard.addMoney')}
            icon={'ArrowDownWithLine'}
            action={addMoney}
            type={'primary'}
            style={{width: '49%'}}
          />
          <Button
            label={t('dashboard.sendMoney')}
            icon={'ArrowUpWithLine'}
            action={sendMoney}
            type={'primary'}
            style={{width: '49%'}}
          />
        </View>
      </View>
    );
  };

  const cardListContainer = () => {
    return (
      <Card_Main_Container
        style={{width: '100%', height: '100%'}}
        withRemove={false}
        leftTitleBottom={Util.Functions.MoneyFormat(
          reduxState.UserDetails.availableBalance,
        )}
        leftTitleBottomExt={'SAR'}
        leftTitleTop={t('dashboard.mainAccount')}
        rightTitleTop={''}
      />
    );
  };

  return (
    <View>
      <CardsSlider
        style={{marginTop: 20}}
        cardHeight={120}
        cardsList={[
          {
            id: reduxState.UserDetails.wallets[0].id,
            component: cardListContainer,
          },
        ]}
        contentList={[cardContent, cardContent, cardContent, cardContent]}
      />
    </View>
  );
};
