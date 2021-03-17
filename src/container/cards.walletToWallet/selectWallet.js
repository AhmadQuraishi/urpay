// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import Text from '../../components/Text';
import Flag from 'react-native-flags';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import Card from '../../components/Card';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {Util} from '../../util';
import type {BalancesType, OnCardSelectType, SelectedAccountType} from './index';

type Props = {
    cardsList: BalancesType[],
    type: 'from' | 'to',
    onSelect(OnCardSelectType): void,
    selectedAccounts: SelectedAccountType,
    close(): void,
};
export const Cards_WalletToWallet_Select = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);


    const onSelect = (isMainWallet, selectedCardIndex: number) => {
        const result = {type: props.type};

        if (isMainWallet) {
            result.isMainWallet = true;
            result.account = null;
        } else {
            result.isMainWallet = false;
            result.account = props.cardsList[selectedCardIndex].id;
        }
        props.onSelect(result);
    };

    const renderTitle = () => {
        if (props.type === 'from') {
            return ('Select from account');
        } else {
            return ('Select to account');
        }
    };

    return (
        <PageContainer withPadding={false} withScroll={false}>
            <AppHeader leftIcon={{icon: 'Cancel', action: props.close}} headerText={renderTitle()}/>
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 10,
                paddingHorizontal: AppStyles.page_padding,
                marginTop: 20,
            }}>
                <Text size={4} weight={'bold'}>MAIN WALLET</Text>
                <Icon name={'URPay'} width={32} height={32} fill={AppStyles.primary_color_2}/>
            </View>
            <Card style={{
                backgroundColor: AppStyles.base_color_10,
                paddingHorizontal: AppStyles.page_padding,
                paddingVertical: 10,
            }}>
                <TouchableOpacity onPress={onSelect.bind(this, true)}
                                  style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Text size={5}><Text weight={'bold'} size={5}>SAR </Text>
                        {Util.Functions.MoneyFormat(reduxState.UserDetails.availableBalance)}
                    </Text>
                    <Flag size={32} code={'SA'} type={'flat'} style={{marginLeft: 5}}/>
                </TouchableOpacity>
            </Card>

            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: AppStyles.page_padding,
                marginTop: 20,
            }}>
                <Text size={4} weight={'bold'}>*{props.cardsList[0].maskedVpan} CARD WALLETS</Text>
                <Icon name={'Visa'} width={32} height={32} fill={AppStyles.primary_color_2}/>
            </View>
            <Card style={{
                backgroundColor: AppStyles.base_color_10,
                paddingHorizontal: AppStyles.page_padding,
                paddingVertical: 10,
                marginTop: 5,
            }}>
                {
                    props.cardsList.map((account, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                onPress={onSelect.bind(this, false, index)}
                                style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    paddingVertical: 5,
                                }}>
                                <Text size={5}>
                                    <Text weight={'bold'} size={5}>{account.currency} </Text>
                                    {Util.Functions.MoneyFormat(account.balance)}
                                </Text>
                                <Flag size={32} code={Util.Functions.GetCurrencyFlag(account.currency)} type={'flat'}
                                      style={{marginLeft: 5}}/>
                            </TouchableOpacity>
                        );
                    })
                }
            </Card>
        </PageContainer>
    );
};
