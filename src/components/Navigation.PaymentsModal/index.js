// @flow
import * as React from 'react';
import {View, Animated} from 'react-native';
import style from './style';
import {BlurContainer} from '../BlurContainer';
import Text from '../Text';
import {SliderModal_Expandable} from '../SliderModal.Expandable';
import {SliderModal} from '../SliderModal';
import {Button_Icon} from '../Button.Icon';
import {AppStyles} from '../../App.style';
import {Payment_Modal_Item} from './item';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useTranslation} from 'react-i18next';

type Props = {
    state: any,
    navigation: any,
    close: ()=>void,
};
export const Navigation_PaymentsModal = (props: Props): * => {
    const modalRef = React.useRef();
    const {t} = useTranslation();
    const animationRef = React.useRef(new Animated.Value(0)).current;


    React.useEffect(() => {
        setTimeout(() => {
            Animated.spring(animationRef, {
                toValue: 1,
                useNativeDriver: true,
            }).start();
        }, 200);

    }, []);

    const onClick = (type: string) => {
        switch (type) {
            case 'send-money':
                props.navigation.navigate(PrivateRoutes.DASHBOARD.SEND_MONEY);
                break;
            case 'qr-payment':
                props.navigation.navigate(PrivateRoutes.DASHBOARD.CAMERA_SCAN);
                break;
            case 'request-money':
                props.navigation.navigate(PrivateRoutes.DASHBOARD.REQUEST_MONEY);
                break;
            case 'bill-payment':
                break;
            case 'government-payment':
                break;
        }
        onClose();
    };

    const onClose = () => {
        Animated.timing(animationRef, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
        }).start(() => {
            modalRef.current.onClose();
        });
    };

    return (
        <>
            <SliderModal ref={modalRef} closeOnClickOutside={true} onClose={props.close} isModal={false}
                         showClose={false} bgColor={'#fff'}
                         heightSizes={[520]}
                         selectedHeightIndex={1}>
                <View style={style.menuContainer}>
                    <View style={{flexDirection: 'column'}}>
                        <Payment_Modal_Item icon={'SendMoney_Menu'} text={t('general.sendMoney')}
                                            action={onClick.bind(this, 'send-money')}/>
                        <Payment_Modal_Item icon={'ScanQR'} text={t('general.scanQR')}
                                            action={onClick.bind(this, 'qr-payment')}/>
                        <Payment_Modal_Item icon={'Request_Menu'} text={t('general.requestMoney')}
                                            action={onClick.bind(this, 'request-money')}/>
                        <Payment_Modal_Item icon={'Bill_Payment_Menu'} text={t('general.billPayment')}
                                            action={onClick.bind(this, 'bill-payment')}/>
                        <Payment_Modal_Item icon={'Gov_Menu'} text={t('general.governmentPayment')}
                                            action={onClick.bind(this, 'government-payment')} withBorder={false}/>
                    </View>
                </View>
            </SliderModal>
            <Animated.View style={[
                style.closeIconContainer,
                {
                    transform: [{scale: animationRef.interpolate({inputRange: [0, 1], outputRange: [0, 1]})}],
                },
            ]}>
                <Button_Icon
                    style={style.closeIcon}
                    icon={'Cancel'} color={AppStyles.base_color_10}
                    size={15} onPress={onClose}/>
            </Animated.View>
        </>
    );
};
