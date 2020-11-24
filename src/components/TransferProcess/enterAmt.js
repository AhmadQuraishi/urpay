// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppStyles} from "../../App.style";
import Pages_TopUp from "../Pages.TopupEnterAmount";
import {SliderModal} from "../SliderModal";


type Props = {
    close: ()=>void
};
export const TransferProcess_EnterAmt = (props: Props) => {
    const topUpModalRef = React.useRef();

    const closeTopUpModal = React.useCallback(() => {
        topUpModalRef.current.onClose();
    }, []);
    return (
        <SliderModal ref={topUpModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[680]} selectedHeightIndex={1} isModal={false}>
            <Pages_TopUp showAccountInfo={false} action={onMoneyEntered} closeAction={closeTopUpModal}/>
        </SliderModal>
    );
};
