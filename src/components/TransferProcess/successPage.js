// @flow
import * as React from 'react';
import {View} from 'react-native';
import {SliderModal} from "../SliderModal";
import {AppStyles} from "../../App.style";
import type {TransferProcessContextTypes} from "./index";
import {TransferProcessContext} from "./index";
import {Util} from "../../util";
import {Pages_SuccessPage} from "../Pages.SuccessPage";
import {useTranslation} from "react-i18next";


type Props = {
    close: ()=>void,
};
export const TransferProcess_SuccessPage = (props: Props) => {
    const {t} = useTranslation();
    const passCodeModalRef = React.useRef();
    const TransferProcess: TransferProcessContextTypes = React.useContext(TransferProcessContext);
    const {height} = Util.Functions.GetDeviceDimensions();


    const onClose = React.useCallback(() => {
        // passCodeModalRef.current.onClose();
    }, []);
    return (
        <SliderModal ref={passCodeModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[height]} selectedHeightIndex={1} isModal={false}>
            <Pages_SuccessPage amt={Util.Functions.MoneyFormat(TransferProcess.txnDetails.total)}
                               closeAction={props.close}
                               message={t('transfer.messages.1')}/>
        </SliderModal>
    );
};
