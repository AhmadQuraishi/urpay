// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import * as Keychain from 'react-native-keychain';
import style from './style';
import API from '../../API';
import {AppHeader} from "../../components/AppHeader";
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import StandardButton from "../../components/buttons/Button";


type Props = {};
export const EnableBiometrics = (props: Props) => {
    const skip = React.useCallback(() => {
        props.navigation.push('EnableNotification');
    }, []);

    const enableBio = React.useCallback(async () => {
        //enable bio
        const userName = '0508017385';
        const password = '12345';
        await Keychain.setGenericPassword(userName, password, {
            accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
            accessible: Keychain.ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY
        });
    }, []);
    return (
        <>
            <AppHeader rightIcon={[{icon: 'Skip', action: skip, type: 'text'}]} headerText={""}/>
            <View style={style.mainContainer}>
                <ScrollView alwaysBounceVertical={false} contentContainerStyle={{alignItems: 'center'}}>
                    <View style={style.animationContainer}>
                        <Icon name={'Animation_Fingerprint'}/>
                    </View>
                    <View style={{width: '80%', alignItems: 'center'}}>
                        <Text style={style.bigText}>
                            Enable Biometrics{"\n"}
                            <Text>(Face ID / Fingerprint)</Text>
                        </Text>
                        <Text style={style.smallText}>
                            Set your biometrics for easier future login
                        </Text>

                        <StandardButton label={'Enable'} loading={false} action={enableBio} style={style.enableButt}/>
                    </View>
                </ScrollView>
            </View>
        </>
    );
};
