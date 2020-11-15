// @flow
import * as React from 'react';
import {TouchableOpacity, View} from "react-native";
import style from './style';
import Icon from "../Icons";
import {AppStyles} from "../../App.style";
import Text from "../Text";
import {Util} from "../../util";

type Props = {
    key: string,
    index: number,
    onPress: ()=>void,
    isFocused: boolean,
    iconName: string,
    iconColor?: string,
    options: *,
    route: *,

};
export const MoreNav_MoreNavItem = (props: Props) => {
    const {route, onPress, options, iconName, isFocused, iconColor} = props;
    return (
        <TouchableOpacity key={route.name}
                          onPress={onPress}
                          style={[style.mainTitleWrapper]}>
            <View style={[style.iconAndLabel, isFocused ? style.activeTitle : null]}>
                <Icon
                    name={iconName}
                    width={25}
                    height={25}
                    fill={iconColor ? iconColor : isFocused ? AppStyles.base_color_10 : AppStyles.primary_color_2}
                />
                <Text size={5}
                      style={{marginLeft: 15, color: isFocused ? AppStyles.base_color_10 : AppStyles.base_color_4}}>
                    {options.tabBarLabel}
                </Text>
            </View>
            <Text
                style={{
                    color: AppStyles.font_colored,
                    marginRight: 30,
                    fontSize: Util.Functions.FontSize(12),
                }}>
                {route.leftText ? 'English' : ''}
            </Text>
        </TouchableOpacity>
    );
};
