// @flow
import * as React from 'react';
import {Animated, Dimensions, Modal, Platform, ScrollView, View, Image} from 'react-native';
import style from './_style';
import {Button_IconButton} from '../../components/Button.IconButton';
import {Button_Icon} from '../../components/Button.Icon';
import {AppStyles} from '../../App.style';
import {ProfilePicture} from '../../components/ProfilePicture';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {Dashboard_TopSection} from './topSection';

type Props = {};
export const Dashboard = (props: Props): any => {
    const reduxState: ReducerTypes = useSelector(state => state);



    return (
        <ScrollView horizontal={false} scrollEnabled={Platform.OS === 'ios'} pagingEnabled={false}
                    alwaysBounceHorizontal={false} bounces={false}
                    showsHorizontalScrollIndicator={false}>
            <Dashboard_TopSection/>
        </ScrollView>
    );
};
