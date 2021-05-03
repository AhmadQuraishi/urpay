// @flow
import * as React from 'react';
import {View} from 'react-native';
import {QuickTransfers} from '../../components/QuickTransfers';
import {AppStyles} from '../../App.style';
import {Dashboard_Headers} from './headerText';
import {useNavigation} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useTranslation} from 'react-i18next';

type Props = {};
export const Dashboard_QuickTransfers = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const addNewAction = () => {
        if (reduxState.UserDetails.wallets[0].tier === Util.Constants.TIERS_LIST.A) {
            navigation.push(PrivateRoutes.DASHBOARD.VERIFICATIONS_LIST);
        } else if (reduxState.UserDetails.consumerStatus !== Util.Constants.USER_STATUS.ACTIVE) {
            navigation.push(PrivateRoutes.DASHBOARD.PROFILE_KYC);
        } else {
            navigation.push('SendMoney_AddBeneficiary');
        }

    };

    const onClick = (id) => {
        dispatch(SetComingSoon(true));
    };

    const seeAllAction = () => {
        navigation.push(PrivateRoutes.DASHBOARD.SEND_MONEY)
    };
    return (
        <View style={{marginBottom: 10}}>
            <Dashboard_Headers title={t('dashboard.quickTransfer')} seeAllAction={seeAllAction}/>
            <QuickTransfers style={{paddingLeft: AppStyles.page_padding}} addAction={addNewAction}
                            data={[{id: '1', name: 'Ali Bashiti', action: onClick}, {
                                id: '1',
                                name: 'Khaled Jabari',
                                action: onClick,
                            }, {id: '1', name: 'Mohamed Arqum', action: onClick}]}/>
        </View>
    );
};
