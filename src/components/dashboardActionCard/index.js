// @flow
import * as React from 'react';
import {View, Dimensions} from 'react-native';
import style from './style';
import Icon from "../Icons";
import {AppStyles} from "../../App.style";
import Text from "../Text";

type Props = {
    icon: string,
    label: string,
};
export const DashboardActionCard = (props: Props) => {
    const _deviceWidth = Dimensions.get('window').width;

    return (
        <View style={style.mainContainer}>

            <Icon name={props.icon} width={_deviceWidth * 0.1} height={_deviceWidth * 0.1}
                  fill={AppStyles.icon_color_2}/>
            <View style={{height:35,justifyContent:'flex-start',marginTop:5}}>
                <Text style={style.label}>{props.label}</Text>
            </View>
        </View>
    );
};
