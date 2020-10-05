// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style'
import Icon from "../Icons";
import Text from "../Text";
import {ProgressBar} from "../ProgressBar";

type Props = {
    level: 0 | 1 | 2,
};
export const UserLevel = (props: Props) => {

    const getUserLevel = () => {
        if (props.level === 0) {
            return "10%"
        } else if (props.level === 1) {
            return "50%";
        } else {
            return "100%"
        }
    }
    return (
        <View style={style.mainContainer}>
            <View style={style.headerContainer}>
                <View style={{flexDirection: 'row'}}>
                    <Icon name={'Star'} width={20} height={20} fill={null}/>
                    <Text style={style.headerText}>You are almost there!</Text>
                </View>
                <Text style={style.levelText}>
                    Level {props.level + 1}
                </Text>
            </View>
            <ProgressBar percentage={getUserLevel()}/>
            <View style={{marginTop: 10}}>
                <Text style={style.lightText}>Your profile is almost completed.</Text>
                <Text style={style.lightText}>Verify your ID and you are done</Text>
            </View>
        </View>
    );
};
