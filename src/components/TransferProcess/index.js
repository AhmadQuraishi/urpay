// @flow
import * as React from 'react';
import {Animated, Modal, View, ScrollView} from 'react-native';
import {AppStyles} from "../../App.style";
import {Loader} from "../Loader";
import {SliderModal} from "../SliderModal";
import Pages_TopUp from "../Pages.TopupEnterAmount";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {useSelector} from "react-redux";
import {Util} from "../../util";
import {TransferProcess_Confirmation} from "./confirmation";


type Props = {
    transferType: 'toWallet' | 'toMobile' | 'toMerchant',
    amt?: number | string | null,
    close: ()=>void,
};
export const TransferProcess = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const [showTransferProcess, setShowTransferProcess] = React.useState(false);
    const [submitting, setSubmitting] = React.useState(false);
    const modalRef = React.useRef();
    const {height, width} = React.useRef(Util.Functions.GetDeviceDimensions()).current;
    const slideAnimation = React.useRef(new Animated.Value(1)).current;

    React.useEffect(() => {
        if (props.amt === null) {
            setShowTransferProcess(true);
        }
    }, []);


    /**
     * close transfer Modal
     * @type {function(): void}
     */
    const onModalClose = React.useCallback(() => {
        console.log('Close');
    }, []);

    const onMoneyEntered = React.useCallback((enteredValue) => {
        console.log(enteredValue);
        setShowTransferProcess(true);
    }, []);


    return (
        <Modal visible={true} animationType={'slide'} transparent={true}>
            {
                props.amt === null &&
                <Pages_TopUp showAccountInfo={false} action={onMoneyEntered} closeAction={props.close}/>
            }
            {
                true &&
                <SliderModal ref={modalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                             heightSizes={[height * 0.75]} selectedHeightIndex={1}>

                    <ScrollView>
                        <View style={{width: width}}>
                            <TransferProcess_Confirmation/>
                        </View>
                    </ScrollView>
                    {
                        submitting && <Loader visible={true}/>
                    }
                </SliderModal>
            }
        </Modal>
    )

};
