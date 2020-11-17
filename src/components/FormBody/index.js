// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import KeyboardAvoidingView from "../KeyboardAvoidingView";
import PageContainer from "../PageContainer";
import {AppStyles} from "../../App.style";


const FormBody = (props: { children: *, handleKeyboard: boolean, backgroundColor: string }): * => {

    if (props.handleKeyboard === true) {
        return (
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <ScrollView style={{padding: AppStyles.page_padding, backgroundColor: props.backgroundColor}}
                            contentContainerStyle={{paddingBottom: 50}} keyboardShouldPersistTaps='handled'>
                    {props.children}
                </ScrollView>
            </KeyboardAvoidingView>
        )
    } else {
        return (
            <ScrollView style={{padding: AppStyles.page_padding, backgroundColor: props.backgroundColor}}
                        keyboardShouldPersistTaps='handled'>
                {props.children}
            </ScrollView>
        )
    }
};

FormBody.defaultProps = {
    handleKeyboard: true,
    backgroundColor: AppStyles.body_bg_color_4
}

export default FormBody
