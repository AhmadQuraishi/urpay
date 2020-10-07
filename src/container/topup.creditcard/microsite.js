// @flow
import * as React from 'react';
import {Modal, View} from 'react-native';
import {AppHeader} from "../../components/AppHeader";
import {WebView} from "react-native-webview";


type Props = {
    url?: string | null,
    amt:number,
    finished: (status: 'success' | 'failed' | 'timeout')=>void,
    close: ()=>void,
};
export const MicroSite = (props: Props) => {

    const timeoutVar = React.useRef();

    const _onLoad = React.useCallback((state) => {
        console.log(state.url);

        if (state && state.url && state.url === "http://34.254.168.73:17080/PGW/Success") {
            clearTimeout(timeoutVar.current);
            props.finished('success', props.amt);
        } else if (state && state.url && state.url === "http://34.254.168.73:17080/PGW/Fail") {
            clearTimeout(timeoutVar.current);
            props.finished('failed');
        }

    }, []);
    return (
        <Modal visible={props.url !== null} animationType={'slide'}>
            <>
                <AppHeader headerText={'Payment'}
                           leftIcon={{icon: "Back", action: props.close}}/>
                {
                    props.url !== null && <WebView
                        source={{uri: props.url}} onNavigationStateChange={_onLoad}/>
                }
            </>
        </Modal>
    );
};
