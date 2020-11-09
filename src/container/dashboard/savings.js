// @flow
import * as React from 'react';
import {View} from 'react-native';
import _style from './_style';
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import Card from "../../components/Card";

type Props = {

};
export const Savings = (props: Props):* => {
    return (
        <Card style={_style.savingsContainer}>
            <View>
                <Text size={5} weight={'regular'} style={_style.savingTitle}>Savings</Text>
                <Text size={4} weight={'light'} style={[_style.savingSubTitle]}>You are completely on track, keep it up!</Text>
            </View>
            <View style={_style.savingsIcon}>
                <Icon name={'Savings'} width={100} height={55} fill={null}/>
            </View>
        </Card>
    );
};
