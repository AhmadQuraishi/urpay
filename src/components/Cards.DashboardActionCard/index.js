// @flow
import * as React from 'react';
import {View, Dimensions, TouchableOpacity} from 'react-native';
import style from './style';
import Icon from "../Icons";
import {AppStyles} from "../../App.style";
import Text from "../Text";

type Props = {
    icon: string,
    onPress: ()=>void,
    label: string,
    isYouth: boolean,
};
export const Cards_DashboardActionCard = (props: Props) => {
    const _deviceWidth = Dimensions.get('window').width;
    const resize = AppStyles.isYouth ? 0.25 : 0.1
    return (
        <TouchableOpacity style={[style.mainContainer]} onPress={props.onPress}>
            <Icon name={props.icon} width={_deviceWidth * resize} height={_deviceWidth * resize}
                  fill={AppStyles.primary_color_2} isYouth={props.isYouth === true}/>
            <View style={{height: 35, justifyContent: 'flex-start', marginTop: 5}}>
                <Text size={3} weight={'light'}
                      style={[style.label]}>{props.label}</Text>
            </View>
        </TouchableOpacity>
    );
};
