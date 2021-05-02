// @flow
import React from 'react';
import {View, Modal} from 'react-native';
import {WebView} from 'react-native-webview';
import {AppHeader} from '../AppHeader';

type MicroSiteProps = {
    titleText: string,
    url: string,
    action: 'createCard' | 'confirmPayment',
    close: (isForcedClose: boolean, withError: boolean, paymentID?: string)=>void,
}

const MicroSite = (props: MicroSiteProps) => {
    const getParams = ({url}) => {
        console.log("here is you url",url);
        if (!url) {
            props.close(true);
            return false;
        }
        const closePgCheck = new RegExp('pgresult', 'g');
        const isFound = closePgCheck.test(url);

        if (isFound === true) {
            props.close(false, false, '');
            return false;
        } else {
            return true;
        }
    };

    return (
        <Modal visible={true} statusBarTranslucent={true}>
            <View style={{flex: 1}}>
                <AppHeader headerText={props.titleText}
                           leftIcon={{icon: 'Back', action: props.close.bind(this, true)}}/>
                <WebView source={{uri: props.url}} onNavigationStateChange={getParams}
                         scrollEnabled={true} useWebKit={true}/>
            </View>
        </Modal>
    );
};

MicroSite.defaultProps = {
    keyboardType: '',
    action: 'createCard',
};

export default MicroSite;
