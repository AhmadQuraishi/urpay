// @flow
import * as React from 'react';
import {View, Modal, TouchableOpacity, Animated, Easing} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import style from './style';
import {Util} from '../../util';
import Text from '../Text';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';
import {ProfilePicture} from '../ProfilePicture';
import AsyncStorage from '@react-native-community/async-storage';
import {SliderModal} from '../SliderModal';
import {useTranslation} from 'react-i18next';


type Props = {
    close: ()=>void,
    qrString: string,
    userName: string,
    message: string,
};
export const QRModal = (props: Props) => {
    const {t, i18n} = useTranslation();
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const modalHeight = height * 0.6;
    const modalRef = React.useRef();
    const [qrCodeComp, setQRCodeComp] = React.useState<{ qr: string, userName: string }>(null);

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
        const walletID = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.WALLET_ID);
        let userName = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.NAME);
        console.log(userName);
        userName = JSON.parse(userName);
        userName = i18n.language === 'ar' ? userName.ar : userName.en;
        const qr = Util.Functions.GenerateQRCodeDATA({
            to: 'consumer',
            storeLabel: 'Al MALAZ STORE',
            TerminalLabel: '2334334',
            tranVATamount: '1.00',
            dynamic: false,
            SAQRid: walletID,
            fixedFee: 50,
            ver: '010000',
            InstanceID: '01',
            dateAndTime: 'B20200122T09000120210122T090001',
            CategoryCode: '5814',
            transAmount: 15.75,
            merchantName: 'FALCON CAFE',
            merchantCity: 'RIYADH',
            crc: 6304,
        });
        setQRCodeComp({qr: qr, userName: userName});
    };


    return (
        <SliderModal ref={modalRef} closeOnClickOutside={true} isModal={true} onClose={props.close}
                     heightSizes={[modalHeight]}
                     selectedHeightIndex={1}>
            <View style={{height:400}}>
                <TouchableOpacity style={style.closeIconContainer} onPress={onClose}>
                    <Icon name={'Cancel'} width={15} height={15} fill={AppStyles.base_color_3}/>
                </TouchableOpacity>
                <View style={style.bodyContainer}>
                    <ProfilePicture imgBgColor={`rgba(${Util.Functions.HexToRgb(AppStyles.base_color_1)},0.2)`}
                                    profileName={props.userName || qrCodeComp?.userName}
                                    profileNameTextStyle={{color: AppStyles.base_color_1}}/>

                    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                        <View style={style.logoContainer}>
                            <Icon name={'URPay'} width={30} height={30} fill={'#fff'}/>
                        </View>
                        {
                            qrCodeComp !== null &&
                            <QRCode
                                style={{marginTop: 20}}
                                value={qrCodeComp.qr}
                                size={height * 0.25}
                            />
                        }
                    </View>
                </View>
            </View>
        </SliderModal>
    );
};
