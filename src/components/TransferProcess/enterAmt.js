// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppStyles} from "../../App.style";
import Pages_TopUp from "../Pages.TopupEnterAmount";
import {SliderModal} from "../SliderModal";
import {Util} from "../../util";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {useSelector} from "react-redux";
import {LOGIN_STATUS} from "../../redux/redux.actions/setLoginStatus";


type Props = {
    close: ()=>void,
    onMoneyEntered: (amount: string)=>void
};
export const TransferProcess_EnterAmt = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const topUpModalRef = React.useRef();
    const {height} = Util.Functions.GetDeviceDimensions();

    const closeTopUpModal = React.useCallback(() => {
        topUpModalRef.current.onClose();
    }, []);
    return (
        <SliderModal ref={topUpModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[height]} selectedHeightIndex={1} isModal={false}>
            <Pages_TopUp showAccountInfo={reduxState.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN} action={props.onMoneyEntered}
                         remaining={reduxState.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN ? 1000 : undefined}
                         balacne={reduxState.UserDetailsan.availableBalance} max={20000}
                         closeAction={closeTopUpModal}/>
        </SliderModal>
    );
};
