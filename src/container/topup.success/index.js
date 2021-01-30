// @flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Pages_SuccessPage} from '../../components/Pages.SuccessPage';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';


type Props = {
    params: { amt: number | string }
};
export const Topup_Success = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const {params} = props.route;

    React.useEffect(() => {
        getWalletDetails();
    }, []);


    const getWalletDetails = async () => {
        try {
            await Util.SharedProcess.GetWalletDetails(reduxState.UserDetails.wallets[0].id);
        } catch (e) {

        }
    };
    const goDashboard = () => {
        props.navigation.navigate('dashboard');
    };
    return (
        <Pages_SuccessPage amt={params.amt} showClose={false} message={t('topUp.messages.1')}
                           actionButton={[{label: t('general.done'), action: goDashboard}]}/>
    );
};
