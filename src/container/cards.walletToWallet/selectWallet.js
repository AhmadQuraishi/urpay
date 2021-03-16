// @flow
import * as React from 'react';
import {View} from 'react-native';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import Text from '../../components/Text';
import Flag from 'react-native-flags';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import Card from '../../components/Card';

type Props = {
    cardNumber: string,
    cardsList: { currency: string, balance: number }[],
    close(): void,
};
export const Cards_WalletToWallet_Select = (props: Props) => {
    return (
        <PageContainer withPadding={false} withScroll={false}>
            <AppHeader leftIcon={{icon: 'Cancel', action: props.close}} headerText={'Select from account'}/>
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
                <View
                    style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Text size={5}><Text weight={'bold'} size={5}>SAR</Text> 123,000.00</Text>
                    <Flag size={32} code={'SA'} type={'flat'} style={{marginLeft: 5}}/>
                </View>
            </Card>

            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: AppStyles.page_padding,
                marginTop: 20,
            }}>
                <Text size={4} weight={'bold'}>*{props.cardNumber} CARD WALLETS</Text>
                <Icon name={'Visa'} width={32} height={32} fill={AppStyles.primary_color_2}/>
            </View>
            <Card style={{
                backgroundColor: AppStyles.base_color_10,
                paddingHorizontal: AppStyles.page_padding,
                paddingVertical: 10,
                marginTop: 5,
            }}>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingVertical: 5,
                    }}>
                    <Text size={5}><Text weight={'bold'} size={5}>SAR</Text> 123,000.00</Text>
                    <Flag size={32} code={'SA'} type={'flat'} style={{marginLeft: 5}}/>
                </View>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderTopColor: AppStyles.base_color_8,
                        borderTopWidth: 1,
                        paddingVertical: 5,
                    }}>
                    <Text size={5}><Text weight={'bold'} size={5}>SAR</Text> 123,000.00</Text>
                    <Flag size={32} code={'SA'} type={'flat'} style={{marginLeft: 5}}/>
                </View>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderTopColor: AppStyles.base_color_8,
                        borderTopWidth: 1,
                        paddingVertical: 5,
                    }}>
                    <Text size={5}><Text weight={'bold'} size={5}>SAR</Text> 123,000.00</Text>
                    <Flag size={32} code={'SA'} type={'flat'} style={{marginLeft: 5}}/>
                </View>

            </Card>
        </PageContainer>
    );
};
