import React, { useCallback, useMemo, useRef } from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { useStyle } from 'src/Theme/useStyle';

import styles from './styles';
import { IScreenProps } from '../screen';
import Screen from '../screen';
export interface IScreenWithMicroSiteProps extends IScreenProps {
    url: string;
    javaScriptEnabled?: boolean;
    injectedJavaScript?: string;
    titleText?: string;
    action?: 'createCard' | 'confirmPayment';
    onClose: (isForcedClose: boolean, withError?: boolean, paymentID?: string) => void;
    onMessage?: (event: any) => void;
}

const ScreenWithMicroSite: React.FC<IScreenWithMicroSiteProps> = (
    ({
        url,
        javaScriptEnabled = true,
        injectedJavaScript,
        onClose,
        onMessage,
        ...rest
    }) => {
        const viewStyles = useStyle(styles);

        const hasCalledOnClose = useRef(false);

        const handleNavigationStateChange = useCallback(
          ({ url: navigationUrl }: { url: string }) => {
            if (!navigationUrl) {
              onClose(true);
              return false;
            }
        
            const closePgCheck = new RegExp('pgresult', 'g');
            const isFound = closePgCheck.test(navigationUrl);
        
            if (isFound === true && !hasCalledOnClose.current) {
              hasCalledOnClose.current = true; // Prevent duplicate calls
              onClose(false, false, '');
              return false;
            }
        
            return true;
          },
          [onClose]
        );


    


        const renderWebView = useMemo(() => {
            const webViewProps = {
                onNavigationStateChange: handleNavigationStateChange,
                scrollEnabled: true,
                useWebKit: true,
                javaScriptEnabled,
                injectedJavaScript,
                onMessage,
            };           

            return (
                <WebView
                    startInLoadingState
                    source={{ uri: url }}
                    {...webViewProps}
                />
            );
        }, [
            url,
           
            handleNavigationStateChange,
            javaScriptEnabled,
            injectedJavaScript,
            onMessage,
        ]);



        return (
            <Screen {...rest}>
                <View style={viewStyles.container}>
                    {renderWebView}
                </View>
            </Screen>
        );
    }
);

export default React.memo(ScreenWithMicroSite);

