// @flow
import * as React from 'react';
import {View, Animated} from 'react-native';
import style from './style';
import Text from '../Text';
import {ActivityIndicator} from '../ActivityIndicator';
import {useTranslation} from 'react-i18next';

type Props = {
    isShowing: boolean,
};
export const ContactsList_SyncingContacts = (props: Props) => {
    const {t} = useTranslation();
    const compHeight = React.useRef(60).current;
    const animationRef = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        //animate showing and hiding component;
        Animated.timing(animationRef, {
            toValue: props.isShowing === true ? 1 : 0,
            duration: 150,
            useNativeDriver: true,
        }).start();
    }, [props.isShowing]);

    return (
        <Animated.View style={[style.syncingContactsContainer, {
            height: compHeight,
            transform: [{
                translateY: animationRef.interpolate({
                    inputRange: [0, 1],
                    outputRange: [compHeight, 0],
                }),
            }],
        }]}>
            <Text size={2} weight={'light'} style={{marginRight: 5}}>{t('sendMoney.syncingContacts')}</Text>
            <ActivityIndicator/>
        </Animated.View>
    );
};

