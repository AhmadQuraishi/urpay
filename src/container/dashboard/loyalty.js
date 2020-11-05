// @flow
import * as React from 'react';
import {View} from 'react-native'
import style from './style';
import {Amount} from "../../components/Amount";
import Text from "../../components/Text";
import StandardButton from "../../components/Button";
import Icon from "../../components/Icons";
import {AppStyles} from "../../App.style";

type Props = {};
export const Loyalty = (props: Props) => {
    const TopUp = React.useCallback(() => {

    }, []);
    return (
        <View style={style.loyaltyContainer}>
            <View>
                <Text type={'normal'} style={style.loyaltyLabel}>Loyalty Point</Text>
            </View>
            <View style={style.loyaltyPointsContainer}>
                <Icon name={'Loyalty'} width={18} height={18} fill={AppStyles.icon_color_3}/>
                <Text type={'normal'} style={style.loyaltyPointsText}>1,800</Text>
            </View>
        </View>
    );
};

