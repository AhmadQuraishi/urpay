// @flow
import * as React from 'react';
import {View, ScrollView, TouchableOpacity, Image, Platform} from 'react-native';
import i18n from '../../i18next/i18n';
import style from './style';
import {AppHeader} from '../../components/AppHeader';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Card from '../../components/Card';
import {useTranslation} from 'react-i18next';
import {Util} from '../../util';
import {TopupList_BankTransfer} from './bankTransfer';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';
import {useDispatch} from 'react-redux';


type Props = {};

export const TopupList: * = (props: Props): * => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [showIBAN, setShowIBANK] = React.useState(false);
    const config = React.useRef([
        // {
        //     id: Util.Constants.TOP_UP_OPTION_IDS.AL_RAJHI,
        //     header: t('topUp.myAlrajhiAccount'),
        //     description: t('topUp.myAlrajhiAccount_description'),
        //     icons: [{name: 'Alrajhi'}]
        // },
        ...Platform.OS === 'ios' ?
            [{
                id: Util.Constants.TOP_UP_OPTION_IDS.APPLE_PAY,
                header: t('topUp.applePay'),
                description: t('topUp.applePay_description'),
                icons: [{name: 'ApplePay', color: '#000'}],
            }] : [],
        {
            id: Util.Constants.TOP_UP_OPTION_IDS.DEBIT_CREDIT_CARD,
            header: t('topUp.cards'),
            description: t('topUp.cards_description'),
            icons: [{name: 'Visa', color: '#071e74'}, {name: 'Mastercard'}, {name: 'MADA'}],
        },
        {
            id: Util.Constants.TOP_UP_OPTION_IDS.BANK_TRANSFER,
            header: t('topUp.bankTransfer'),
            description: t('topUp.bankTransfer_description'),
            icons: [{}],
        },
        {
            id: Util.Constants.TOP_UP_OPTION_IDS.SADAD,
            header: t('topUp.sadad'),
            description: t('topUp.sadad_description'),
            icons: [{name: 'SADAD', color: '#071e74'}],
        },
        {
            id: Util.Constants.TOP_UP_OPTION_IDS.LOYALTY_POINTS,
            header: t('topUp.loyaltyCashback'),
            description: t('topUp.loyaltyCashback_description'),
            icons: [{}],
        },
        {
            id: Util.Constants.TOP_UP_OPTION_IDS.SADAD,
            header: t('topUp.voucher'),
            description: t('topUp.voucher_description'),
            icons: [{}],
        },
    ]).current;


    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const creditCard = React.useCallback((optionId) => {
        if (optionId === Util.Constants.TOP_UP_OPTION_IDS.BANK_TRANSFER) {
            //no need to enter amount.
            setShowIBANK(true);
        } else if ([Util.Constants.TOP_UP_OPTION_IDS.DEBIT_CREDIT_CARD, Util.Constants.TOP_UP_OPTION_IDS.APPLE_PAY].indexOf(optionId) > -1) {
            props.navigation.push('TopupEnterAmount', {topUpOptionId: optionId});
        }else if (Util.Constants.TOP_UP_OPTION_IDS.LOYALTY_POINTS.indexOf(optionId) > -1) {
            dispatch(SetComingSoon(true));
            //props.navigation.push('TopupLoyaltyCards', {topUpOptionId: optionId});
        } else {
            dispatch(SetComingSoon(true));
        }
    }, []);

    return (
        <>
            <AppHeader headerText={t('topUp.addMoney')} leftIcon={{icon: 'Back', action: goBack}}/>
            <View style={style.mainContainer}>
                <ScrollView contentContainerStyle={{padding: 15}}>
                    <Text size={5} weight={'light'} style={style.topText}>{t('topUp.messages.3')}</Text>
                    {
                        config.map((card, index) => {
                            return (
                                <Card key={index} style={style.cardContainer} onPress={creditCard.bind(this, card.id)}>
                                    <Text size={5} weight={'regular'} style={style.header}>{card.header}</Text>
                                    <Text size={4} weight={'light'} style={style.description}>{card.description}</Text>
                                    <View style={style.iconContainer}>
                                        {
                                            card.icons.map((icon, index) => {
                                                if (icon.name === 'Alrajhi') {
                                                    return (
                                                        <Image key={index}
                                                               source={require('../../assets/img/blue_logo.png')}
                                                               style={{width: 20, height: 20}} resizeMode={'contain'}/>
                                                    );
                                                } else {
                                                    return (
                                                        <Icon key={index} name={icon.name} width={30} height={30}
                                                              fill={icon.color || AppStyles.base_color_1}
                                                              style={{marginLeft: 10}}/>
                                                    );
                                                }

                                            })
                                        }
                                    </View>
                                </Card>

                            );
                        })
                    }
                </ScrollView>
            </View>
            {
                showIBAN === true && <TopupList_BankTransfer onClose={setShowIBANK.bind(this, false)}/>
            }
        </>
    );
};
