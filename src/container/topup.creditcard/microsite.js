// @flow
import * as React from 'react';
import {Modal, View} from 'react-native';
import {AppHeader} from "../../components/AppHeader";
import {WebView} from "react-native-webview";


type Props = {
    url?: string | null,
    finished: (status: 'success' | 'failed' | 'timeout')=>void,
    close: ()=>void,
};
export const MicroSite = (props: Props) => {

    const timeoutVar = React.useRef();
    React.useEffect(()=>{
        return(()=>{
            clearTimeout(timeoutVar.current);
        })
    },[]);

    const _onLoad = React.useCallback((state) => {
        console.log(state.url);
        timeoutVar.current = setTimeout(() => {
            props.finished('timeout');
        }, 1 * 60 * 1000);

        if (state && state.url && state.url === "http://34.254.168.73:17080/PGW/Success") {
            clearTimeout(timeoutVar.current);
            props.finished('success');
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
                <WebView
                    source={{uri: props.url}} onNavigationStateChange={_onLoad}/>
            </>
        </Modal>
    );
};
