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
    isYouth: boolean,
};
export const DashboardActionCard = (props: Props) => {
    const _deviceWidth = Dimensions.get('window').width;
    const resize = AppStyles.isYouth ? 0.25 : 0.1
    const _cardWidth = (_deviceWidth / 3) - 20;
    return (
        <View style={[style.mainContainer, {
            flex:1,
            minWidth: _cardWidth,
            marginRight:10,
            height: 100,
            marginBottom:10,
            backgroundColor: AppStyles.supporting_color_1,
        }]}>
            <Icon name={props.icon} width={_deviceWidth * resize} height={_deviceWidth * resize}
                  fill={AppStyles.isYouth ? '#fff' : AppStyles.base_color_10} isYouth={props.isYouth === true}/>
            <View style={{height: 35, justifyContent: 'flex-start', marginTop: 5}}>
                <Text
                    style={[style.label]}>{props.label}</Text>
            </View>
        </View>
    );
};
