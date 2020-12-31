// @flow
import * as React from 'react';
import {Animated, Dimensions, Modal, Platform, ScrollView, View} from 'react-native';
import _style from './_style';
import {AppHeader} from '../../components/AppHeader';
import Text from '../../components/Text';
import {Balance} from './balance';
import {Loyalty} from './loyalty';
import {AppStyles} from '../../App.style';
import {UserLevel} from '../../components/UserLevel_Tier';
import {Savings} from './savings';
import Icon from '../../components/Icons';
import {useDispatch, useSelector} from 'react-redux';
import {UpgradeMessage} from '../upgrade.message';
import {Dashboard_Camera} from './camera';
import {Dashboard_TransactionsList} from './transactionList';
import {Dashboard_ActionCards} from './actionCards';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useTranslation} from 'react-i18next';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';

type Props = {};
export const Dashboard = (props: Props): any => {

    return (
        <ScrollView horizontal={true} scrollEnabled={Platform.OS === 'ios'} pagingEnabled={true}
                    alwaysBounceHorizontal={false} bounces={false}
                    showsHorizontalScrollIndicator={false}>


        </ScrollView>
    );
};
