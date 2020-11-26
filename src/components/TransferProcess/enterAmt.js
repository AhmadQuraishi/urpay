// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppStyles} from "../../App.style";
import Pages_TopUp from "../Pages.TopupEnterAmount";
import {SliderModal} from "../SliderModal";
import {Util} from "../../util";


type Props = {
    close: ()=>void,
    onMoneyEntered: (amount: string)=>void
};
export const TransferProcess_EnterAmt = (props: Props) => {
    const topUpModalRef = React.useRef();
    const {height} = Util.Functions.GetDeviceDimensions();

    const closeTopUpModal = React.useCallback(() => {
        topUpModalRef.current.onClose();
    }, []);
    return (
        <SliderModal ref={topUpModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[height]} selectedHeightIndex={1} isModal={false}>
            <Pages_TopUp showAccountInfo={false} action={props.onMoneyEntered} closeAction={closeTopUpModal}/>
        </SliderModal>
    );
};
