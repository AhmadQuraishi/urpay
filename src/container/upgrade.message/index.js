// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './style';
import Icon from "../../components/Icons";
import {AppHeader} from "../../components/AppHeader";
import Text from "../../components/Text";
import StandardButton from "../../components/Button";
import {Pages_StepPage} from "../../components/Pages.stepPage";
import {sub} from "react-native-reanimated";


type Props = {
    close: (upgrade: boolean)=>void,
};
export const UpgradeMessage = (props: Props) => {

    const submit = React.useCallback(() => {
        props.close(true);
    }, []);

    const message = `To be able to use the Wallet app and enjoy all services and features, please complete customer information.\n\nYou are two steps away from using the Wallet app.`
    return (
        <>
            <Pages_StepPage icon={'Animation_Rocket'} withSkip={true} skipText={'Cancel'} close={props.close}
                            title={'Welcome To the Wallet'}
                            description={message}
                            actions={[{label: 'Next', action: submit, style: style.butt}, {
                                label: 'Later',
                                type:'secondary',
                                action: props.close,
                                style: {}
                            }]}/>
        </>
    );
};
