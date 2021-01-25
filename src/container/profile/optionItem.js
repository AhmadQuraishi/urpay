// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from "./style";
import Icon from "../../components/Icons";
import {AppStyles} from "../../App.style";
import Text from "../../components/Text";
import Switcher from "../../components/inputFields/Switcher";


type Props = {
    icon: string,
    label: string,
    subLabel?: string,
    isToggle: boolean,
    toggleValue: boolean,
    onPress: ()=>void,
};
export const Profile_OptionItem = (props: Props) => {
    return (
        <View style={style.row}>
            <Icon
                style={{marginRight: 20}}
                name={props.icon}
                width={20}
                height={20}
                fill={AppStyles.primary_color_2}
            />
            {
                props.isToggle === false &&
                <TouchableOpacity style={[style.rowContainer]} onPress={props.onPress}>
                    <View>
                        <Text size={6} weight={'light'} style={[style.label]}>{props.label}</Text>
                        {
                            props.subLabel &&
                            <Text size={4} weight={'light'} style={[style.subLabel]}>{props.subLabel}</Text>
                        }
                    </View>
                    <View style={{marginRight: 25}}>
                        <Icon
                            name={'Next'}
                            width={15}
                            height={15}
                            fill={AppStyles.icon_color_3}
                        />
                    </View>
                </TouchableOpacity>
            }
            {
                props.isToggle === true &&
                <View style={style.rowContainer}>
                    <Text size={6} weight={'light'} style={[style.label]}>{props.label}</Text>
                    <Switcher
                        value={props.toggleValue}
                        upperFunction={props.onPress}
                        style={{marginRight: 25}}
                    />
                </View>
            }
        </View>
    );
};

Profile_OptionItem.defaultProps = {
    isToggle: false
}
