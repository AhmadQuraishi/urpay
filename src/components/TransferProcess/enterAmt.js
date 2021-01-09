// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppStyles} from '../../App.style';
import Pages_EnterAmt from '../Pages.EnterAmount';
import {SliderModal} from '../SliderModal';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {LOGIN_STATUS} from '../../redux/redux.actions/setLoginStatus';
import type {TransferProcessContextTypes} from './index';
import {TransferProcessContext} from './index';
import {useTranslation} from 'react-i18next';


type Props = {
    close: ()=>void,
    onMoneyEntered: (amount: string, formattedAmt: string, includeFees?: boolean)=>void,
    showIncludeFeesSwitch: boolean,
    headerTitle: string,

};
export const TransferProcess_EnterAmt = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const TransferProcess: TransferProcessContextTypes = React.useContext(TransferProcessContext);
    const topUpModalRef = React.useRef();
    const {t} = useTranslation();
    const {height} = Util.Functions.GetDeviceDimensions();

    const closeTopUpModal = React.useCallback(() => {
        topUpModalRef.current.onClose();
    }, []);

    return (
        <SliderModal ref={topUpModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[height]} selectedHeightIndex={1} isModal={false}>
            <Pages_EnterAmt headerTitle={props.headerTitle}
                            message={TransferProcess.notURPayCustomer ? t('transfer.messages.2') : null}
                            showAccountInfo={reduxState.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN}
                            action={props.onMoneyEntered}
                            showIncludeFeesToggle={props.showIncludeFeesSwitch}
                            remaining={reduxState.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN ? 1000 : undefined}
                            balance={reduxState.UserDetails.availableBalance} max={20000}
                            closeAction={closeTopUpModal}/>
        </SliderModal>
    );
};
