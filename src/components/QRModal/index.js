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


type Props = {
    close: ()=>void,
    qrString: string,
    userName: string,
    message: string,
};
export const QRModal = (props: Props) => {
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const modalHeight = height * 0.6;
    const animationVar = new Animated.Value(0);

    React.useEffect(() => {
        Animated.timing(animationVar, {
            duration: 250,
            toValue: 1,
            easing: Easing.ease,
            useNativeDriver: true
        }).start();
    }, []);

    const onClose = React.useCallback(() => {
        Animated.timing(animationVar, {
            duration: 250,
            toValue: 0,
            useNativeDriver: true
        }).start(() => {
            props.close();
        });
    }, []);
    return (
        <Modal visible={true} statusBarTranslucent={true} transparent={true}>
            <Animated.View style={[style.mainContainer, {
                height: modalHeight,
                width: width,
                transform: [{
                    translateY: animationVar.interpolate({
                        inputRange: [0, 1],
                        outputRange: [modalHeight, 0]
                    })
                }]
            }]}>
                <TouchableOpacity style={style.closeIconContainer} onPress={onClose}>
                    <Icon name={'Cancel'} width={15} height={15} fill={AppStyles.base_color_3}/>
                </TouchableOpacity>
                <View style={style.bodyContainer}>
                    <ProfilePicture imgBgColor={`rgba(${Util.Functions.HexToRgb(AppStyles.base_color_1)},0.2)`}
                                    profileName={props.userName}
                                    profileNameTextStyle={{color: AppStyles.base_color_1}}/>

                    <View style={{flex: 1, justifyContent:'center'}}>
                        <QRCode
                            style={{marginTop: 20}}
                            value="http://awesome.link.qr"
                            size={height * 0.25}
                        />
                    </View>
                </View>
            </Animated.View>
        </Modal>
    );
};
