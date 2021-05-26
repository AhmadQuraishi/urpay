// @flow
import * as React from 'react';
import {TouchableOpacity, View, ScrollView} from 'react-native';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import style from './style';
import {ProfilePicture} from '../../components/ProfilePicture';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {GradientContainer} from '../../components/GradientContainer';
import {useTranslation} from 'react-i18next';
import {ProgressBar} from '../../components/ProgressBar';
import PageContainer from '../../components/PageContainer';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {Util} from '../../util';

type Props = {
    steps: string[],
};
export const ProcessIndicator = (props: Props) => {


    return (
        <View style={style.indicatorContainer}>

            {props.steps.map((elm, index) => ({
            {if()}
                <View style={style.circleStep}>

                </View>

            }))}


        </View>
    );
};
