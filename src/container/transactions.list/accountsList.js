// @flow
import * as React from 'react';
import {DeviceEventEmitter, TouchableOpacity, View} from 'react-native';
import _ from 'lodash';
import {useNavigation} from '@react-navigation/core';
import API from '../../api';
import {CardsSlider} from '../../components/Cards.Slider';
import style from './accountsList.style';
import Button from '../../components/Button';
import {Card_Main_Container} from '../../components/Card.Main.Container';
import {Util} from '../../util';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {PrivateRoutes} from '../../routes/RoutesList';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AccountsListAddNew} from './accountsList.addNew';
import {useTranslation} from 'react-i18next';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';

type AccountsListType = {
  label: string,
  accountNum: string,
  showingAccount: string,
  balance: number,
  currency: string,
};
type Props = {
  setIsWallet: (isWallet: boolean) => void,
  setCardId: (cardId: string) => void,
};
export const _AccountsList = (props: Props): * => {
  const navigation = useNavigation();
  const reduxState: ReducerTypes = useSelector((state) => state);
  const [vPan, setVPan] = React.useState(false);
  const dispatch = useDispatch();
  const [accountsList, setAccountsList] =
    React.useState<AccountsListType[]>(null);
  const vpan = React.useRef();
  const selectedCardIndex = React.useRef(null);
  const {t} = useTranslation();
  React.useEffect(() => {
    _getAccountsList();
    const event = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.CURRENCY_ADDED,
      _getAccountsList,
    );
    return () => {
      event.remove();
    };
  }, []);

  const addNewCurrency = () => {
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.ADD_NEW_CURRENCY);
  };
  const _addMoneyAction = (isWalletAccount: boolean) => {
    if (isWalletAccount === true) {
      DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
    } else {
    }
  };
  const _sendMoneyAction = (isWalletAccount: boolean) => {
    if (isWalletAccount === true) {
      navigation.navigate(PrivateRoutes.DASHBOARD.SEND_MONEY);
    } else {
    }
  };
  const load = (index: number) => {
    if (accountsList) {
      navigation.navigate(PrivateRoutes.CARDS.WALLET_TO_WALLET_TRANFER, {
        type: 'load',
        vpan: vPan,
        accountNumber: accountsList[index - 1].accountNum,
        currency: accountsList[index - 1].currency,
        currencyCode: accountsList[index - 1].currencyCode,
        balance: accountsList[index - 1].balance,
        showingAccount: accountsList[index - 1].showingAccount,
      });
    }
  };

  const unload = (index: number) => {
    if (accountsList) {
      navigation.navigate(PrivateRoutes.CARDS.WALLET_TO_WALLET_TRANFER, {
        type: 'unload',
        vpan: vPan,
        accountNumber: accountsList[index - 1].accountNum,
        currency: accountsList[index - 1].currency,
        currencyCode: accountsList[index - 1].currencyCode,
        balance: accountsList[index - 1].balance,
        showingAccount: accountsList[index - 1].showingAccount,
      });
    }
  };

  const _getAccountsList = async () => {
    try {
      const response = await API.API_Calls.Cards.getCardsListInquiry({
        consumerId: reduxState.UserDetails.consumerId,
      });
      if (response.withError === true) {
        dispatch(SetToast('Not able to get accounts list', 'danger'));
        navigation.goBack();
        return;
      }
      console.log('__________CARDS LIST');
      console.log(response.body.cardDetailsList);
      API.setHeaderData({cardsToken: response.body.cardsListToken});
      const accountSummary = [];
      //set first card as selected card to get transactions list
      props.setCardId(
        response.body.cardDetailsList[0].cardDetails.responseCardIdentifier
          .vPan,
      );
      vpan.current =
        response.body.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan;
      props.setCardList(response.body.cardDetailsList);
      setVPan(
        response.body.cardDetailsList[0].cardDetails.responseCardIdentifier
          .vPan,
      );
      getCardDetails(
        response.body.cardDetailsList[0].cardDetails.responseCardIdentifier
          .vPan,
      );
      for (let x = 0; x < response.body.accountDetailsList.length; x++) {
        const details = response.body.accountDetailsList[x].accountDetails;
        accountSummary.push({
          label: `${details.currency.alphaCode} Account`,
          balance: details.availableBalance,
          currency: details.currency.alphaCode,
          currencyCode: details.currency.currCode,
          accountNum: details.accountNumber,
          showingAccount: `*${details.accountNumber.substr(
            details.accountNumber.length - 8,
          )}`,
        });
      }
      // Util.Functions.LayoutAnimation('easeInEaseOut');
      setAccountsList(accountSummary);
    } catch (e) {
      console.log(e);
      navigation.goBack();
    }
  };

  const getCardDetails = async (vPan) => {
    try {
      const response = await API.API_Calls.Cards.getCardsDetails({
        cardId: vPan,
        customerCode: reduxState.UserDetails.consumerId,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        props.setPriority(
          response.body.cardDetailsList[0].LinkedAccountsList[0].Priority,
        );
        // console.log(response.body.cardDetailsList[0])
        // let renewDate = await dateDetails(response.body.cardDetailsList[0].cardDetails.expiryDate)
        //  dispatch(SetIsTabsShowing(false));
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const _removeAccount = async () => {
    const accountNumber =
      accountsList[selectedCardIndex.current - 1].accountNum;
    try {
      const response = await API.API_Calls.Cards.removeCardAccountCurrency({
        accountNumber: accountNumber,
        vpan: vpan.current,
      });
      if (response.withError === true) {
        dispatch(SetToast(t('cards.message.24'), 'danger'));
        return;
      }
      dispatch(SetToast(t('cards.message.25'), 'success'));
      _getAccountsList();
    } catch (e) {
      console.log(e);
      dispatch(SetToast(t('cards.message.24'), 'danger'));
    }
  };

  //============= Render Content ==========
  const _cardContent = ({index}): * => {
    //this is for main account
    if (index === 0 || index === cardsList.length - 1) {
      return (
        <View style={style.cardContent}>
          <View style={style.cardContentContainer}>
            <Button
              label={t('cards.addMoney')}
              icon={'ArrowDownWithLine'}
              action={_addMoneyAction.bind(this, true)}
              type={'primary'}
              style={{width: '49%'}}
            />
            <Button
              label={t('cards.sendMoney')}
              icon={'ArrowUpWithLine'}
              action={_sendMoneyAction.bind(this, true)}
              type={'primary'}
              style={{width: '49%'}}
            />
          </View>
        </View>
      );
    } else {
      return (
        <View style={style.cardContent}>
          <View style={style.cardContentContainer}>
            <Button
              label={t('cards.addMoney')}
              icon={'ArrowDownWithLine'}
              action={load.bind(this, index)}
              type={'primary'}
              style={{width: '49%'}}
            />
            <Button
              label={t('cards.sendMoney')}
              icon={'ArrowUpWithLine'}
              action={unload.bind(this, index)}
              type={'primary'}
              style={{width: '49%'}}
            />
          </View>
        </View>
      );
    }
  };

  const _walletCardContainer = () => {
    return (
      <Card_Main_Container
        style={{width: '100%', height: '100%'}}
        withRemove={false}
        leftTitleBottom={Util.Functions.MoneyFormat(
          reduxState.UserDetails.availableBalance,
        )}
        leftTitleBottomExt={t('cards.SAR')}
        leftTitleTop={t('cards.mainAccount')}
        rightTitleTop={' '}
      />
    );
  };

  const _cardListContainer = ({id}) => {
    const account: AccountsListType = _.find(accountsList || [], {
      accountNum: id,
    });

    const getBgColor = () => {
      switch (account.currency) {
        case 'SAR':
          return '#787E8C';
        case 'USD':
          return '#56A3A6';
        case 'EUR':
          return '#B65A65';
        case 'AED':
          return '#5771A3';
        case 'GBP':
          return '#B5995B';
      }
    };
    return (
      <Card_Main_Container
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: getBgColor(),
        }}
        leftTitleBottom={Util.Functions.MoneyFormat(account.balance)}
        leftTitleBottomExt={account.currency}
        leftTitleTop={account.label}
        iconAction={_moreMenuAction}
        rightTitleTop={account.showingAccount}
      />
    );
  };

  const _moreMenuAction = (actionType: 'remove') => {
    if (actionType === 'remove') {
      Util.Functions.Alert(
        t('cards.remove'),
        t('cards.messages.26'),
        'aa',
        t('cards.yes'),
        t('cards.cancel'),
        (id, isSuccess) => {
          if (isSuccess === true) {
            _removeAccount();
          }
        },
      );
    }
  };

  const _onAccountChange = (index: number) => {
    selectedCardIndex.current = index;
    if (index === cardsList.length - 1 || index === 0) {
      props.setIsWallet(true);
    } else {
      props.setIsWallet(false);
    }
  };

  const _addCompo = () => {
    return (
      <TouchableOpacity
        onPress={addNewCurrency}
        style={[
          {
            width: '100%',
            height: '100%',
            borderRadius: AppStyles.card_border_radius,
            backgroundColor: AppStyles.base_color_10,
            justifyContent: 'center',
          },
          AppStyles.shadow(),
        ]}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            overflow: 'hidden',
            borderTopLeft: AppStyles.card_border_radius,
            borderTopRight: AppStyles.card_border_radius,
            height: '100%',
          }}>
          <Icon
            name={'AddCurrencyCurve'}
            width={200}
            height={100}
            style={{
              position: 'absolute',
              top: 0,
            }}
          />
          <Icon
            name={'Plus'}
            width={20}
            height={20}
            fill={AppStyles.primary_color_3}
          />
          <Text size={8} style={{marginLeft: 10}}>
            {t('cards.addNewCurrency')}
          </Text>
          <Icon
            name={'AddCurrenciesList'}
            width={200}
            height={50}
            style={{
              position: 'absolute',
              bottom: 0,
            }}
          />
        </View>
      </TouchableOpacity>
    );
  };

  const cardsList = [
    {
      id: reduxState.UserDetails.wallets[0].id,
      component: _walletCardContainer,
    },
    ...(accountsList === null
      ? []
      : accountsList.map((x) => ({
          id: x.accountNum,
          component: _cardListContainer,
        }))),
    {
      id: 'add',
      component: _addCompo,
    },
  ];

  const contentList = [
    _cardContent,
    _cardContent,
    ...(accountsList === null ? [] : accountsList.map((x) => _cardContent)),
  ];

  return (
    <>
      <View>
        {accountsList === null ? (
          <View style={{paddingVertical: 50}}>
            <ActivityIndicator
              color={AppStyles.primary_color_3}
              size={'large'}
            />
          </View>
        ) : (
          <CardsSlider
            style={{marginTop: 20}}
            cardHeight={120}
            initialCardSelectionIndex={0}
            cardsList={cardsList}
            onCardChange={_onAccountChange}
            contentList={contentList}
          />
        )}
      </View>
      <AccountsListAddNew vpan={vpan.current} />
    </>
  );
};
