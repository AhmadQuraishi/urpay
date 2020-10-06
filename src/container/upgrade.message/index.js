// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './style';
import Icon from "../../components/Icons";
import {AppHeader} from "../../components/AppHeader";
import Text from "../../components/Text";
import StandardButton from "../../components/buttons/Button";


type Props = {
    close: (upgrade:boolean)=>void,
};
export const UpgradeMessage = (props: Props) => {

    const submit = React.useCallback(() => {
        props.close(true);
    }, []);
    return (
        <>
            <AppHeader headerText={""} rightIcon={[{icon: "Cancel", action: props.close, type: 'text'}]}/>
            <ScrollView alwaysBounceVertical={false} style={style.mainContainer}
                        contentContainerStyle={style.containerStyle}>
                <View style={{width: 300, height: 300}}>
                    <Icon name={'Animation_Rocket'}/>
                </View>
                <View style={style.textContainer}>
                    <Text style={style.header}>
                        Welcome To the Wallet
                    </Text>
                    <Text style={style.paragraph}>
                        To be able to use the Wallet app and enjoy all services and features, please complete customer
                        information.{"\n"}{"\n"}
                        You are two steps away from using the Wallet app.
                    </Text>
                </View>
                <View>
                    <StandardButton label={'Next'} loading={false} action={submit} style={[style.butt]}/>
                    <StandardButton label={'Later'} loading={false} action={props.close} style={[style.buttSecondary]} fontStyle={style.buttSecondaryFont}/>
                </View>
            </ScrollView>
        </>
    );
};
