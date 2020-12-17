// @flow
import * as React from 'react';
import {Modal, View, ScrollView, I18nManager} from 'react-native';
import {useNavigation} from "@react-navigation/core";
import RNRestart from 'react-native-restart';
import {useDispatch} from "react-redux";
import AsyncStorage from "@react-native-community/async-storage";
import {Navigation_MoreNav} from "../../components/Navigation.moreNav";
import {AppHeader} from "../../components/AppHeader";
import {Navigation_MoreNav_Item} from "../../components/Navigation.moreNav/navItem";
import {Util} from "../../util";
import {ClearReducer} from "../../redux/redux.actions/clearRedcuers";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import {useTranslation} from "react-i18next";
import {initializeLang} from "../../i18next/i18n";


type Props = {
    show: boolean,
    close: ()=>void,
};
export const MoreOptions = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation();


    const logout = async () => {
        await AsyncStorage.clear();
        await Util.Functions.ResetBio();
        dispatch(ClearReducer());
        dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_NOT_REGISTERED));
        navigation.navigate('Registration');
    }

    const changeLanguage = async (lang) => {
        try {
            //check the current language and toggle it to the other language.
            let language = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.LANG);
            if (language === Util.Constants.LANGUAGES.EN) {
                language = Util.Constants.LANGUAGES.AR;
            } else {
                language = Util.Constants.LANGUAGES.EN;
            }

            const direction = Util.Functions.GetLanguageDirection(language);

            if (direction === 'rtl') {
                await I18nManager.forceRTL(true);
            } else {
                await I18nManager.forceRTL(false);
            }

            await AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.LANG, language);
            Util.Functions.Alert(t('general.changeLanguage'), t('general.messages.8'), '33', 'Yes', 'Cancel', (id, isSuccess) => {
                if (isSuccess) {
                    RNRestart.Restart();
                }
            });
        } catch (e) {
            console.log(e);
        }
    }

    const options = React.useRef([
        {
            name: 'changeLanguage',
            label: t('general.changeLanguage'),
            icon: 'Logout',
            onPress: changeLanguage
        },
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
