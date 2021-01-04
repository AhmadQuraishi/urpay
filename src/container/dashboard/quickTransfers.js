// @flow
import * as React from 'react';
import {View} from 'react-native';
import {QuickTransfers} from '../../components/QuickTransfers';
import {AppStyles} from '../../App.style';
import {Dashboard_Headers} from './headers';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';

type Props = {};
export const Dashboard_QuickTransfers = (props: Props) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const addNewAction = () => {
        navigation.push('SendMoney_AddBeneficiary');
    };

    const onClick = (id) => {
        dispatch(SetComingSoon(true));
    };

    const seeAllAction = () => {
        dispatch(SetComingSoon(true));
    };
    return (
        <View style={{marginBottom:10}}>
            <Dashboard_Headers title={'Quick Transfers'} seeAllAction={seeAllAction}/>
            <QuickTransfers style={{paddingLeft: AppStyles.page_padding}} addAction={addNewAction}
                            data={[{id: '1', name: 'Ali Bashiti', action: onClick}, {
                                id: '1',
                                name: 'Khaled Jabari',
                                action: onClick,
                            }, {id: '1', name: 'Mohamed Arqum', action: onClick}]}/>
        </View>
    );
};
