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
                <Text style={style.savingTitle}>Savings</Text>
                <Text style={style.savingSubTitle}>You are completely on track, keep it up!</Text>
            </View>
            <View style={style.savingsIcon}>
                <Icon name={'Savings'} width={90} height={45} fill={null}/>
            </View>
        </View>
    );
};
