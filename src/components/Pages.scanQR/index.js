// @flow
import * as React from 'react';
import {View, TouchableOpacity, Vibration, Linking} from 'react-native';
import style from './style';
import {RNCamera} from 'react-native-camera';
import Permissions from 'react-native-permissions';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';

type Props = {
    scannedQRCode: (code: string)=>void,
    enableQRScanning: boolean,
    showQRCode: ()=>void,
    style: any,
};
export const Pages_ScanQR = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();

    React.useEffect(() => {
        //check camera permission
        dispatch(SetIsTabsShowing(false));
        setTimeout(() => {
            if (Util.Functions.IsIOS()) {
                Permissions.check(Permissions.PERMISSIONS.IOS.CAMERA)
                    .then(result => {
                        if ([Permissions.RESULTS.DENIED, Permissions.RESULTS.BLOCKED].indexOf(result) > -1) {
                            Util.Functions.Alert(t('general.cameraPerm'), t('general.messages.13'), 'camera', t('general.settings'), t('general.cancel'), (id, isAccept) => {
                                if (isAccept) {
                                    Linking.openSettings();
                                }
                            });
                        }
                    });
            }
        }, 1000);

        return (() => {
            dispatch(SetIsTabsShowing(true));
        });
    }, []);

    const onScan = React.useCallback(({data}) => {
        if (props.enableQRScanning === false) {
            return;
        }

        if (data) {
            Vibration.vibrate([400]);
            props.scannedQRCode(data);
        }
    }, [props.enableQRScanning]);
    return (
        <View style={[style.mainContainer, props.style]}>
            <RNCamera captureAudio={false} barCodeTypes={[RNCamera.Constants.BarCodeType.qr]}
                      style={{width: '100%', height: '100%'}} onBarCodeRead={onScan}/>
            <View style={style.overlay}/>
            <Icon name={'Scanning'} width={300} height={300} fill={'rgba(255,255,255,0.5)'}
                  style={{position: 'absolute'}}/>
            <View style={style.centerIcon}>
                <Icon name={'Animation_Scanning'} fill={'#fff'}
                      style={{width: '100%', height: '100%', position: 'absolute'}}/>
                <View style={{width: 30, height: 30}}>
                    <Icon name={'ScanQR'} fill={'#fff'}/>
                </View>
                <Text size={4} weight={'light'} style={style.scanText}>{t('general.scanQRCode')}</Text>
            </View>

            <TouchableOpacity style={style.footerContainer} onPress={props.showQRCode}>
                <View style={style.footerBarcodeSection}>
                    <Icon name={'MyQR'} width={30} height={30} fill={'#fff'} style={style.showQRCodeIcon}/>
                    <View style={{alignItems: 'center'}}>
                        <Icon name={'ArrowUp'} width={15} height={15} fill={'#fff'}/>
                        <Text size={3} weight={'light'} style={style.showQRCodeLabel}>{t('general.showMyQrCode')}</Text>
                    </View>
                </View>
            </TouchableOpacity>
            {
                props.children
            }
        </View>
    );
};
