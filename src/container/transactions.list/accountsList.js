// @flow
import * as React from 'react';
import {View} from 'react-native';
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


type AccountsListType = { label: string, accountNum: string, showingAccount: string, balance: number, currency: string };
type Props = {
    setIsWallet: (isWallet: boolean)=>void,
    setCardId:(cardI)
};
export const _AccountsList = (props: Props): * => {
    const navigation = useNavigation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [accountsList, setAccountsList] = React.useState<AccountsListType[]>([]);


    React.useEffect(() => {
        _getAccountsList();
    }, []);


    const _addMoneyAction = () => {

    };
    const _sendMoneyAction = () => {

    };
    const _getAccountsList = async () => {
        try {
            const response = await API.API_Calls.Cards.getCardsListInquiry({consumerId: reduxState.UserDetails.consumerId});
            if (response.withError === true) {
                dispatch(SetToast('Not able to get accounts list', 'danger'));
                navigation.goBack();
                return;
            }

            const accountSummary = [];
            for (let x = 0; x < response.body.accountDetailsList.length; x++) {
                const details = response.body.accountDetailsList[x].accountDetails;
                accountSummary.push({
                    label: `${details.currency.alphaCode} Account`,
                    balance: details.availableBalance,
                    currency: details.currency.alphaCode,
                    accountNum: details.accountNumber,
                    showingAccount: `*${details.accountNumber.substr(details.accountNumber.length - 8)}`,
                });
            }

            setAccountsList(accountSummary);
        } catch (e) {
            console.log(e);
            navigation.goBack();
        }
    };

    const _cardContent = ({index}): * => {
        //this is for main account
        if (index === 0) {
            return (
                <View style={style.cardContent}>
                    <View style={style.cardContentContainer}>
                        <Button label={'Add Money'} icon={'ArrowDownWithLine'} action={_addMoneyAction} type={'primary'}
                                style={{width: '49%'}}/>
                        <Button label={'Send Money'} icon={'ArrowUpWithLine'} action={_sendMoneyAction} type={'primary'}
                                style={{width: '49%'}}/>
                    </View>
                </View>
            );
        } else {
            return (
                <View style={style.cardContent}>
                    <View style={style.cardContentContainer}>
                        <Button label={'Add Money'} icon={'ArrowDownWithLine'} action={_addMoneyAction} type={'primary'}
                                style={{width: '49%'}}/>
                        <Button label={'Send Money'} icon={'ArrowUpWithLine'} action={_sendMoneyAction} type={'primary'}
                                style={{width: '49%'}}/>
                    </View>
                </View>
            );
        }

    };

    const _walletCardContainer = () => {
        return (
            <Card_Main_Container style={{width: '100%', height: '100%'}}
                                 leftTitleBottom={Util.Functions.MoneyFormat(reduxState.UserDetails.availableBalance)}
                                 leftTitleBottomExt={'SAR'}
                                 leftTitleTop={`Main Account`}
                                 rightTitleTop={`*${reduxState.UserDetails.virtualIBAN.substring(reduxState.UserDetails.virtualIBAN.length - 8)}`}/>
        );
    };

    const _cardListContainer = ({id}) => {
        const account: AccountsListType = _.find(accountsList, {accountNum: id});
        return (
            <Card_Main_Container style={{width: '100%', height: '100%'}}
                                 leftTitleBottom={Util.Functions.MoneyFormat(account.balance)}
                                 leftTitleBottomExt={account.currency}
                                 leftTitleTop={account.label}
                                 rightTitleTop={account.showingAccount}/>
        );
    };

    const _onAccountChange = (index: number) => {
        if (index === 0) {
            props.setIsWallet(true);
        } else {
            props.setIsWallet(false);
        }
    };


    const cardsList = [
        {
            id: reduxState.UserDetails.wallets[0].id,
            component: _walletCardContainer,
        },
        ...accountsList.map(x => ({id: x.accountNum, component: _cardListContainer})),
    ];

    const contentList = [
        _cardContent,
        ...accountsList.map(x => _cardContent),
    ];

    return (
        <View>
            <CardsSlider style={{marginTop: 20}} cardHeight={120}
                         cardsList={cardsList} onCardChange={_onAccountChange}
                         contentList={contentList}/>
        </View>
    );
};
