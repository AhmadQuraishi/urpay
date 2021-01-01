// @flow
import * as React from 'react';
import {View} from 'react-native';
import {useNavigation} from "@react-navigation/core";
import {Cards_DashboardActionCard} from "../../components/Cards.DashboardActionCard";
import {useTranslation} from "react-i18next";
import {AppStyles} from "../../App.style";
import {Util} from '../../util';


type Props = {};
export const Dashboard_ActionCards = (props: Props) => {
    const {t} = useTranslation();
    const navigation = useNavigation();

    const onCardPress = React.useCallback((type: string) => {
        switch (type) {
            case 'sendMoney':
                const qr = Util.Functions.GenerateQRCodeDATA({
                    to: 'merchant',
                    storeLabel: 'Al MALAZ STORE',
                    TerminalLabel: '2280',
                    tranVATamount: '3',
                    dynamic: false,
                    SAQRid: '',
                    fixedFee: 50,
                    ver: '010000',
                    InstanceID: '01',
                    dateAndTime: 'B20200122T09000120210122T090001',
                    CategoryCode: '5814',
                    transAmount: 15.75,
                    merchantName: 'FALCON CAFE',
                    merchantCity: 'RIYADH',
                    crc: 6304
                });
                console.log(qr);
                break;
        }
    }, []);

    return (
        <>
            <Cards_DashboardActionCard icon={'SendMoney'} label={t('dashboard.sendMoney')}
                                       onPress={onCardPress.bind(this, 'sendMoney')}/>
            <Cards_DashboardActionCard icon={'RequestMoney'} label={t('dashboard.requests.requestsList.requestMoney')}
                                       onPress={onCardPress.bind(this, 'requestMoney')}/>
            <Cards_DashboardActionCard icon={'BillPayment'} label={t('dashboard.billPayment')}
                                       onPress={onCardPress.bind(this, 'billPayment')}/>
            <Cards_DashboardActionCard icon={'MarketPlace'} label={t('dashboard.marketPlace')}
                                       onPress={onCardPress.bind(this, 'marketPlace')}/>
            <Cards_DashboardActionCard icon={'Cards'} label={t('dashboard.cards')}
                                       onPress={onCardPress.bind(this, 'cards')}/>
            <Cards_DashboardActionCard icon={'GovPayments'} label={t('dashboard.governmentPayment')}
                                       onPress={onCardPress.bind(this, 'governmentPayment')}/>
        </>
    );
};
