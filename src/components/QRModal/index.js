// @flow
import * as React from 'react';
import {View, Modal, TouchableOpacity, Animated, Easing} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import style from './style';
import {Util} from "../../util";
import Text from "../Text";
import Icon from "../Icons";
import {AppStyles} from "../../App.style";
import {ProfilePicture} from "../ProfilePicture";
import AsyncStorage from "@react-native-community/async-storage";
import {SliderModal} from "../SliderModal";


type Props = {
    close: ()=>void,
    qrString: string,
    userName: string,
    message: string,
};
export const QRModal = (props: Props) => {
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const modalHeight = height * 0.6;
    const modalRef = React.useRef();
    const animationVar = new Animated.Value(0);
    const [qrCode, setQRCode] = React.useState(null);

    React.useEffect(() => {
        if (props.qrString) {
            setQRCode(props.qrString);
        } else {
            getMyQRCode();
        }

    }, []);

    const onClose = React.useCallback(() => {
        modalRef.current.onClose();
    }, []);


    const getMyQRCode = async () => {
        const consumerId = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID);
        console.log(consumerId);
        const qr = Util.Functions.GenerateQRCodeDATA({
            to: 'consumer',
            storeLabel: 'Al MALAZ STORE',
            TerminalLabel: '2334334',
            tranVATamount: '1.00',
            dynamic: false,
            SAQRid: consumerId,
            fixedFee: 50,
            ver: '010000',
            InstanceID: '01',
            dateAndTime: 'B20200122T09000120210122T090001',
            CategoryCode: '5814',
            transAmount: 15.75,
            merchantName: 'FALCON CAFE',
            merchantCity: 'RIYADH',
            crc: 6304
        });
        console.log(qr);
        setQRCode(qr);
    }
    return (
        <SliderModal ref={modalRef} isModal={false} onClose={props.close} heightSizes={[modalHeight]}
                     selectedHeightIndex={1}>
            <View style={{flex: 1}}>
                <TouchableOpacity style={style.closeIconContainer} onPress={onClose}>
                    <Icon name={'Cancel'} width={15} height={15} fill={AppStyles.base_color_3}/>
                </TouchableOpacity>
                <View style={style.bodyContainer}>
                    <ProfilePicture imgBgColor={`rgba(${Util.Functions.HexToRgb(AppStyles.base_color_1)},0.2)`}
                                    profileName={props.userName}
                                    profileNameTextStyle={{color: AppStyles.base_color_1}}/>

                    <View style={{flex: 1, justifyContent: 'center'}}>

                        {
                            qrCode !== null &&
                            <QRCode
                                style={{marginTop: 20}}
                                value={qrCode}
                                size={height * 0.25}
                            />
                        }
                    </View>
                </View>
            </View>
        </SliderModal>
    );
};
