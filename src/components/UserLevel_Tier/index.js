// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style'
import Icon from "../Icons";
import Text from "../Text";
import {ProgressBar} from "../ProgressBar";
import {AppStyles} from "../../App.style";
import Card from "../Card";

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
        <Card style={style.mainContainer}>
            <View style={style.headerContainer}>
                <View style={{flexDirection: 'row', alignItems:'center'}}>
                    <Icon name={'Star'} width={20} height={20} fill={null}/>
                    <Text size={4} weight={'regular'} style={style.headerText}>Please complete customer information</Text>
                </View>
                <Text size={4} weight={'regular'} style={{color:AppStyles.primary_color_2}}>
                    Level {props.level + 1}
                </Text>
            </View>
            <ProgressBar percentage={getUserLevel()}/>
            <View style={{marginTop: 10}}>
                <Text size={3} weight={'light'} style={style.lightText}>Kindly complete customer information to use the wallet.</Text>
            </View>
        </Card>
    );
};
