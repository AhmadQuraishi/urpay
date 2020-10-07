// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import {AppStyles} from "../../App.style";
import Text from "../../components/Text";
import Icon from "../../components/Icons";
import StandardButton from "../../components/buttons/Button";
import {Util} from "../../util";


type Props = {};
export const TopupSuccess = (props: Props) => {
    const {params} = props.route;
    const goDashboard = () => {
        props.navigation.navigate('dashboard');
    }
    return (
        <View style={{backgroundColor: AppStyles.header_bg_color_1}}>
            <AppHeader headerText={""}/>
            <View style={style.contentContainer}>
                <View style={style.animationIcon}>
                    <Icon name={"Animation_Payment_Success"}/>
                </View>
                <Text style={style.bigText}>Your wallet has been funded successfully</Text>

                <StandardButton label={'Go To Dashboard'} loading={false} action={goDashboard} style={style.backButt}/>
            </View>
        </View>
    );
};
