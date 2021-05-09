// @flow
import * as React from 'react';
import {AppState, DeviceEventEmitter, View} from 'react-native';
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


type AccountsListType = { label: string, accountNum: string, showingAccount: string, balance: number, currency: string };
type Props = {
    setIsWallet: (isWallet: boolean)=>void,
    setCardId: (cardId: string)=>void,
};
export const _AccountsList = (props: Props): * => {
        const navigation = useNavigation();
        const reduxState: ReducerTypes = useSelector(state => state);
        const [vPan, setVPan] = React.useState(false);
        const dispatch = useDispatch();
        const [accountsList, setAccountsList] = React.useState<AccountsListType[]>(null);


        React.useEffect(() => {
            _getAccountsList();
        }, []);


        const _addMoneyAction = (isWalletAccount: boolean) => {
            console.log('XXXX: ', isWalletAccount);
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
            console.log(accountsList[index-1])
            if (accountsList) {
                navigation.navigate(PrivateRoutes.CARDS.WALLET_TO_WALLET_TRANFER, {
                    type: 'load',
                  vpan:vPan,
                    accountNumber: accountsList[index - 1].accountNum,
                    currency: accountsList[index - 1].currency,
                   currencyCode:accountsList[index- 1].currencyCode ,
                    balance: accountsList[index - 1].balance,
                    showingAccount:accountsList[index - 1].showingAccount,

                });
            }
        };

        const unload = (index: number) => {
            //----

            if (accountsList) {
                console.log(index)
                console.log(accountsList[index-1])
                console.log("____________????______")

                navigation.navigate(PrivateRoutes.CARDS.WALLET_TO_WALLET_TRANFER, {
                    type: 'unload',
                    vpan:vPan,
                   accountNumber: accountsList[index - 1].accountNum,
                    currency: accountsList[index - 1].currency,
                   currencyCode:accountsList[index- 1].currencyCode ,
                    balance: accountsList[index - 1].balance,

                    showingAccount:accountsList[index - 1].showingAccount,


                });
            }

        };
        const _getAccountsList = async () => {
            try {
                const response = await API.API_Calls.Cards.getCardsListInquiry({consumerId: reduxState.UserDetails.consumerId});
                if (response.withError === true) {
                    dispatch(SetToast('Not able to get accounts list', 'danger'));
                    navigation.goBack();
                    return;
                }
                console.log(response.body.cardDetailsList[0])

                API.setHeaderData({cardsToken: response.body.cardsListToken});
                const accountSummary = [];
                //set first card as selected card to get transactions list
                props.setCardId(response.body.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan);
                props.setCardList(response.body.cardDetailsList);
                setVPan(response.body.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan)
                for (let x = 0; x < response.body.accountDetailsList.length; x++) {
                    const details = response.body.accountDetailsList[x].accountDetails;
                    accountSummary.push({
                        label: `${details.currency.alphaCode} Account`,
                        balance: details.availableBalance,
                        currency: details.currency.alphaCode,
                        currencyCode: details.currency.currCode,
                        accountNum: details.accountNumber,
                        showingAccount: `*${details.accountNumber.substr(details.accountNumber.length - 8)}`,
                    });
                }
                Util.Functions.LayoutAnimation('easeInEaseOut');
                setAccountsList(accountSummary);
            } catch (e) {
                console.log(e);
                navigation.goBack();
            }
        };

        // const _cardContent = ({index}): * => {
        //     //this is for main account
        //     if (index === 0) {
        //         return (
        //             <View style={style.cardContent}>
        //                 <View style={style.cardContentContainer}>
        //                     <Button label={'Add Money'} icon={'ArrowDownWithLine'}
        //                             action={_addMoneyAction.bind(this, true)} type={'primary'}
        //                             style={{width: '49%'}}/>
        //                     <Button label={'Send Money'} icon={'ArrowUpWithLine'}
        //                             action={_sendMoneyAction.bind(this, true)}
        //                             type={'primary'}
        //                             style={{width: '49%'}}/>
        //                 </View>
        //             </View>
        //         );
        //     } else {
        //         return (
        //             <View style={style.cardContent}>
        //                 <View style={style.cardContentContainer}>
        //                     <Button label={'Add Money'} icon={'ArrowDownWithLine'} action={load.bind(this, index)}
        //                             type={'primary'}
        //                             style={{width: '49%'}}/>
        //                     <Button label={'Send Money'} icon={'ArrowUpWithLine'} action={unload.bind(this, index)}
        //                             type={'primary'}
        //                             style={{width: '49%'}}/>
        //                 </View>
        //             </View>
        //         );
        //     }}

            const _removeAccount = async () => {
                const accountNumber = accountsList[selectedCardIndex.current - 2].accountNum;
                try {
                    const response = await API.API_Calls.Cards.removeCardAccountCurrency({
                        accountNumber: accountNumber,
                        vpan: vpan.current,
                    });
                    if (response.withError === true) {
                        dispatch(SetToast('Not able to remove the account', 'danger'));
                        return;
                    }
                    dispatch(SetToast('Account has been removed successfully', 'success'));
                    _getAccountsList();
                } catch (e) {
                    console.log(e);
                    dispatch(SetToast('Not able to remove the account', 'danger'));
                }
            };

            const _cardContent = ({index}): * => {
                //this is for main account
                if (index === 0) {
                    return (
                        <View style={style.cardContent}>
                            <View style={style.cardContentContainer}>
                                <Button label={'Add Money'} icon={'ArrowDownWithLine'}
                                        action={_addMoneyAction.bind(this, true)} type={'primary'}
                                        style={{width: '49%'}}/>
                                <Button label={'Send Money'} icon={'ArrowUpWithLine'}
                                        action={_sendMoneyAction.bind(this, true)}
                                        type={'primary'}
                                        style={{width: '49%'}}/>
                            </View>
                        </View>
                    );
                } else {
                    return (
                        <View style={style.cardContent}>
                            <View style={style.cardContentContainer}>
                                <Button label={'Add Money'} icon={'ArrowDownWithLine'} action={load.bind(this, index)}
                                        type={'primary'}
                                        style={{width: '49%'}}/>
                                <Button label={'Send Money'} icon={'ArrowUpWithLine'} action={unload.bind(this, index)}
                                        type={'primary'}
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
                const account: AccountsListType = _.find(accountsList || [], {accountNum: id});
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
                ...accountsList === null ? [] : accountsList.map(x => ({id: x.accountNum, component: _cardListContainer})),
            ];

            const contentList = [
                _cardContent,
                ...accountsList === null ? [] : accountsList.map(x => _cardContent),
            ];

            return (
                <View>
                    {
                        accountsList === null ?
                            <View style={{paddingVertical: 50}}>
                                <ActivityIndicator color={AppStyles.primary_color_3} size={'large'}/>
                            </View> :
                            <CardsSlider style={{marginTop: 20}} cardHeight={120}
                                         cardsList={cardsList} onCardChange={_onAccountChange}
                                         contentList={contentList}/>
                    }
                </View>
            );

    }
;
