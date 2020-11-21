// @flow
import * as React from 'react';
import {View} from 'react-native';
import moment from 'moment';
import style from './style';
import {AppStyles} from "../../App.style";
import Text from "../../components/Text";
import Icon from "../../components/Icons";
import Button from "../../components/Button";
import {GradientContainer} from "../../components/GradientContainer";
import {Util} from "../../util";
import {useTranslation} from "react-i18next";


type Props = {
    params: { amt: number | string }
};
export const Topup_Success = (props: Props) => {
    const {t} = useTranslation();
    const {params} = props.route;
    const goDashboard = () => {
        props.navigation.navigate('dashboard');
    }
    return (
        <GradientContainer colors={AppStyles.gradiant_color_1} style={style.mainContainer}>
            <View style={style.animationIcon}>
                <Icon name={"Animation_Payment_Success"}/>
            </View>
            <Text size={9} weight={'bold'} style={style.bigText}>{t('topUp.messages.1', {
                amt: params.amt,
                currency: Util.Constants.CURRENCY
            })}</Text>
            <View style={style.lineSeparator}/>
            <Text size={6} weight={'regular'} style={style.bigText}>
                {Util.Functions.DateTimeFormat(new Date())}

            </Text>
            <Button label={'Go To Dashboard'} type={'quaternary'} loading={false} action={goDashboard}
                    style={style.backButt}/>
        </GradientContainer>
    );
};
