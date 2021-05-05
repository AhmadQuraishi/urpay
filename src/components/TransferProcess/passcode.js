// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppStyles} from "../../App.style";
import Passcode from "../Passcode";
import {SliderModal} from "../SliderModal";
import {TransferProcessContext} from "./index";
import {Util} from "../../util";
import type {TransferProcessContextTypes} from "./index";


type Props = {
    close: ()=>void,
    onSubmit: (pin: string)=>Promise<any>
};
export const TransferProcess_Passcode = (props: Props) => {
    const passCodeModalRef = React.useRef();
    const transferProcessContext:TransferProcessContextTypes = React.useContext(TransferProcessContext);
    const {height} = Util.Functions.GetDeviceDimensions();

    const onClose = React.useCallback(() => {
        passCodeModalRef.current.onClose();
    }, []);
    return (
        <SliderModal ref={passCodeModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[height]} selectedHeightIndex={1} isModal={false} >
            <Passcode submitting={false} close={onClose} message={'Enter Your Code'}
                      onSubmit={props.onSubmit}
                      title={'Please Enter'}/>
        </SliderModal>
    );
};
