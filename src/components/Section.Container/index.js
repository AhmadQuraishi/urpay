// @flow
import * as React from 'react';
import {Dimensions, TouchableOpacity, TouchableWithoutFeedback, View} from 'react-native';
import style from './style';
import LinearGradient from 'react-native-linear-gradient';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from '../../util';
import {GradientContainer} from '../GradientContainer';
import {CircleIconView} from '../CircleIconView';


type Props = {
    title: string,
    status: string,
    amount: string,
    currency: string,
    icon: {
        type: 'icon' | 'text' | 'img',
        size: number,
        bg?: string,
        icon?: { name: string, color: string },
        label?: string,
        withShadow: boolean,
        style?: any,
        type2?: 'icon' | 'text' | 'img',
        icon2?: { name: string, color: string },
        label2?: string,
        bg2?: string,
    }
};

export const Section_Container = (props: Props) => {
    console.log('here is your left Icon', props.leftIcon);
    const [left, setLeft] = React.useState(null);
    const windowWidth = Dimensions.get('window').width;
    const windowHeight = Dimensions.get('window').height;


    return (
        <View style={[style.mainContainer, props.style]}>
            <CircleIconView type={props.icon.type} size={(54 / 375) * windowWidth}
                            withShadow={props.icon.withShadow}
                            label2={props.icon.label2}
                            type2={props.icon.type2}
                            bg2={props.icon.bg2}
                            icon2={props.icon.icon2}
                            label={props.icon.label}
                            style={props.icon.style}
                            icon={props.icon.icon}
                            bg={props.icon.bg}/>

            <View style={style.info}>
                <Text weight={14} style={style.name}>{props.title}</Text>
                <Text weight={14} style={style.status}>{props.status}</Text>
                <View style={style.amountSection}>
                    <Text weight={16} style={style.amount}>{props.amount}</Text>
                    <Text weight={12} style={style.currency}> {props.currency}</Text>
                </View>
            </View>
        </View>
    );
};

// Card_Header.defaultProps = {
//   userName: 'User Name',
//   cardNum: '4111 1111 1111 1111',
// };
