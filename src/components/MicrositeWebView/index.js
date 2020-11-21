// @flow
import React from 'react';
import {View, Modal} from 'react-native';
import {WebView} from 'react-native-webview';
import {AppHeader} from "../AppHeader";

type MicroSiteProps = {
    url: string,
    action: 'createCard' | 'confirmPayment',
    close: (isForcedClose: boolean, withError: boolean, paymentID?: string)=>void,
}

const MicroSite = (props: MicroSiteProps) => {
    const getParams = ({url}) => {
        if (!url) {
            props.close(true);
            return false;
        }
        const parseURL = {};
        //setup_intent or payment_intent is part of success URL
        if (!parseURL.setup_intent && !parseURL.payment_intent) {
            return true;
        } else {
            if (props.action === 'createCard') {
                props.close(false, parseURL.setup_intent);
            } else {
                props.close(false, parseURL.payment_intent);
            }
            return false;
        }

    };
    return (
        <Modal visible={true} statusBarTranslucent={true}>
            <View style={{flex: 1}}>
                <AppHeader headerText={""} leftIcon={{icon: 'Back', action: props.close.bind(this,true)}}/>
                <WebView source={{uri: props.url}} onShouldStartLoadWithRequest={getParams}
                         scrollEnabled={true} useWebKit={true}/>
            </View>
        </Modal>
    )
};

MicroSite.defaultProps = {
    action: 'createCard'
};

export default MicroSite
