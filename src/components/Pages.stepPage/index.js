// @flow
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import {AppHeader} from "../AppHeader";
import style from "./style";
import Icon from "../Icons";
import Text from "../Text";
import Button from "../Button";
import type {ButtonProps} from "../Button";


type Props = {
    icon: string,
    withSkip: boolean,
    close: ()=>void,
    title: string,
    description: string,
    actions: Array<ButtonProps>
};
export const Pages_StepPage = (props: Props) => {
    return (
        <View style={{flex: 1}}>
            <AppHeader rightIcon={[props.withSkip ? {icon: 'Skip', action: skip, type: 'text'} : []]} headerText={""}/>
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

                        {
                            props.actions.map((butt, index) => {
                                const {butStyle, ...buttProps} = butt;
                                return (
                                    <Button key={index} {...buttProps}
                                            style={[butStyle, style.enableButt]}/>
                                )
                            })
                        }

                    </View>
                </ScrollView>
            </View>
        </View>
    );
};
