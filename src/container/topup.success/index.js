// @flow
import * as React from 'react';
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
        <Pages_SuccessPage amt={params.amt} showClose={false} message={t('topUp.messages.1')}
                           actionButton={{label: 'Go To Dashboard', action: goDashboard}}/>
    );
};
