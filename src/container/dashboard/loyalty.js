// @flow
import * as React from 'react';
import {View} from 'react-native'
import _style from './_style';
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
        <View style={_style.loyaltyContainer}>
            <View>
                <Text size={5} weight={'light'} style={_style.loyaltyLabel}>Loyalty Point</Text>
            </View>
            <View style={_style.loyaltyPointsContainer}>
                <Icon name={'Loyalty'} width={18} height={18} fill={AppStyles.base_color_10}/>
                <Text size={8} weight={'regular'} style={_style.loyaltyPointsText}>1,800</Text>
            </View>
        </View>
    );
};

