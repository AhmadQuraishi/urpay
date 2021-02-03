// @flow
import * as React from 'react';
import {Linking, View, Animated, LayoutAnimation} from 'react-native';
import style from './_style';
import Text from '../../components/Text';
import Button from '../../components/Button';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import {Util} from '../../util';
import {useDispatch} from 'react-redux';
import SetUserDetails from '../../redux/redux.actions/setUserDetails';
import {useTranslation} from 'react-i18next';
import PushNotification from 'react-native-push-notification';

type Props = {};
export const Dashboard_NotificationPermission = (props: Props) => {
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const animationRef = React.useRef(new Animated.Value(1)).current;
    const {width} = React.useRef(Util.Functions.GetDeviceDimensions()).current;

    const enable = async () => {
        if (Util.Functions.IsIOS()) {
            const {enabled, isFirstTime} = await Util.Functions.CheckNotificationPermission(false);
            if (isFirstTime) {
                await Util.Functions.CheckNotificationPermission(true);
            } else {
                Linking.openSettings();
            }
        } else {
            Linking.openSettings();
        }

    };
    const dismiss = () => {
        Animated.timing(animationRef, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
        }).start(() => {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            dispatch(SetUserDetails({isNotificationAlertShowing: false}));
        });
    };
    return (
        <Animated.View style={[style.notificationAlert, {
            opacity: animationRef.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 1],
            }),
            transform: [{
                translateX: animationRef.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-width, 0],
                }),
            }],
        }]}>
            <Text size={4} weight={'bold'} style={{color: AppStyles.base_color_1}}>
                {t('dashboard.messages.1')}
            </Text>
            <View style={{flexDirection: 'row', justifyContent: 'flex-start'}}>
                <Button label={t('dashboard.enable')} action={enable} type={'primary'}
                        style={[style.notificationAlertButtons]}/>
                <Button label={t('dashboard.dismiss')} action={dismiss} type={'tertiary'}
                        fontStyle={{color: AppStyles.secondary_color_3}}
                        style={[style.notificationAlertButtons, style.dangerColor]}/>
            </View>
        </Animated.View>
    );
};
