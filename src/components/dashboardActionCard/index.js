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
    const _cardWidth = AppStyles.isYouth ? (_deviceWidth / 2) - 20 : (_deviceWidth / 3) - 20;
    return (
        <View style={[style.mainContainer, {
            width: _cardWidth,
            height: _cardWidth - 10,
            backgroundColor: AppStyles.isYouth ? '#10ccdc' : '#fff',
        }]}>
            <Icon name={props.icon} width={_deviceWidth * resize} height={_deviceWidth * resize}
                  fill={AppStyles.isYouth ? '#fff' : AppStyles.icon_color_2} isYouth={props.isYouth === true}/>
            <View style={{height: 35, justifyContent: 'flex-start', marginTop: 5}}>
                <Text
                    style={[style.label, {color: AppStyles.isYouth ? '#fff' : AppStyles.font_light}]}>{props.label}</Text>
            </View>
        </View>
    );
};
