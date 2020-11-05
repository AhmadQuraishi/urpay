// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style';
import Icon from "../../components/Icons";
import Text from "../../components/Text";

type Props = {

};
export const Savings = (props: Props) => {
    return (
        <View style={style.savingsContainer}>
            <View>
                <Text type={'subtitle'} style={style.savingTitle}>Savings</Text>
                <Text type={'subtext'} style={style.savingSubTitle}>You are completely on track, keep it up!</Text>
            </View>
            <View style={style.savingsIcon}>
                <Icon name={'Savings'} width={100} height={55} fill={null}/>
            </View>
        </View>
    );
};
