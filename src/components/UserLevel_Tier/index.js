// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style'
import Icon from "../Icons";
import Text from "../Text";
import {ProgressBar} from "../ProgressBar";
import {AppStyles} from "../../App.style";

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
                <View style={{flexDirection: 'row', alignItems:'center'}}>
                    <Icon name={'Star'} width={20} height={20} fill={null}/>
                    <Text type={'subtext'} style={style.headerText}>Please complete customer information</Text>
                </View>
                <Text type={'subtext'} style={{color:AppStyles.content_heading_color_1}}>
                    Level {props.level + 1}
                </Text>
            </View>
            <ProgressBar percentage={getUserLevel()}/>
            <View style={{marginTop: 10}}>
                <Text type={'subtext'} style={style.lightText}>Kindly complete customer information to use the wallet.</Text>
            </View>
        </View>
    );
};
