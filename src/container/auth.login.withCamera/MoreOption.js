// @flow
import * as React from 'react';
import {Modal, View, ScrollView, I18nManager} from 'react-native';
import {useNavigation} from "@react-navigation/core";
import {useDispatch} from "react-redux";
import AsyncStorage from "@react-native-community/async-storage";
import {Navigation_MoreNav} from "../../components/Navigation.moreNav";
import {AppHeader} from "../../components/AppHeader";
import {Navigation_MoreNav_Item} from "../../components/Navigation.moreNav/navItem";
import {Util} from "../../util";
import {ClearReducer} from "../../redux/redux.actions/clearRedcuers";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import {useTranslation} from "react-i18next";


type Props = {
    show: boolean,
    close: ()=>void,
};
export const MoreOptions = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation();


    const logout = async () => {
        console.log('logout');
        await AsyncStorage.clear();
        await Util.Functions.ResetBio();
        dispatch(ClearReducer());
        dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_NOT_REGISTERED));
        navigation.navigate('Registration');
    }

    const changeLanguage = async (lang) => {
        if (I18nManager.isRTL) {
            I18nManager.forceRTL(false);
        } else {
            if (!I18nManager.isRTL) {
                await I18nManager.forceRTL(true);
            }
        }

        // RNRestart.Restart();
    }

    const options = React.useRef([
        {
            name: 'logout',
            label: t('loginWithCamera.forgetMe'),
            icon: 'Logout',
            onPress: logout


        }
    ]).current;

    return (
        <Modal visible={props.show} animationType={'slide'}>
            <View style={{flex: 1}}>
                <AppHeader leftIcon={{icon: 'Cancel', action: props.close}} headerText={t('loginWithCamera.more')}/>
                <ScrollView>
                    {
                        options.map((option, index) => {
                            return (
                                <Navigation_MoreNav_Item key={index} name={index} index={index} onPress={option.onPress}
                                                         isFocused={false} iconName={option.icon} label={option.label}/>
                            )
                        })
                    }
                </ScrollView>
            </View>
        </Modal>
    );
};
