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
import {Pages_SuccessPage} from "../../components/Pages.SuccessPage";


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
        <Pages_SuccessPage amt={params.amt} showClose={false}
                           actionButton={{label: 'Go To Dashboard', action: goDashboard}}/>
    );
};
