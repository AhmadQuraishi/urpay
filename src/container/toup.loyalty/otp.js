// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppStyles} from '../../App.style';
import Passcode from '../../components/Passcode';
import {SliderModal} from '../../components/SliderModal';
import {Util} from '../../util';
import OTP from '../../components/OTP';
import {Loader} from '../../components/Loader';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';

type Props = {
    close: ()=>void,
    onSubmit: (pin: string)=>Promise<any>
};
export const Topup_OTP = (props: Props) => {
    const passCodeModalRef = React.useRef();
    const {height} = Util.Functions.GetDeviceDimensions();
    const dispatch = useDispatch();

    React.useEffect(() => {
        dispatch(SetIsTabsShowing(false));
    },[])

    const onClose = React.useCallback(() => {
        passCodeModalRef.current.onClose();
    }, []);

    return (
        <SliderModal ref={passCodeModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[height]} selectedHeightIndex={1} isModal={false}>
                <OTP close={onClose} onSubmit={props.onSubmit}  submitting={false} />
        </SliderModal>
    );
};
