// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import _ from 'lodash';
import {UserLevel} from '../../components/UserLevel_Tier';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {useNavigation} from '@react-navigation/core';

type Props = {};
export const Dashboard_Tier = (props: Props) => {
    const navigation = useNavigation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [level, setLevel] = React.useState(0);

    const onClick = React.useCallback(() => {
        navigation.push('VerificationsList');
    }, []);

    const getLevel = (): number => {
        const tier = reduxState.UserDetails.wallets[0].tier;
        if (Util.Constants.TIERS_LIST['A'] === tier) {
            return 0;
        } else if (Util.Constants.TIERS_LIST['B'] === tier) {
            return 1;
        } else if (Util.Constants.TIERS_LIST['C'] === tier) {
            return 2;
        } else {
            return 0;
        }
    };

    if (getLevel() === 3) {
        return null;
    }
    return (
        <TouchableOpacity style={{padding: AppStyles.page_padding, marginBottom: 10}} onPress={onClick}>
            <UserLevel level={getLevel()}/>
        </TouchableOpacity>
    );
};
