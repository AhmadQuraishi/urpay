// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import KeyboardAvoidingView from "../KeyboardAvoidingView";
import PageContainer from "../PageContainer";
import {AppStyles} from "../../App.style";


const FormBody = (props: { children: *, handleKeyboard: boolean }): * => {

    if (props.handleKeyboard === true) {
        return (
            <KeyboardAvoidingView>
                <ScrollView style={{padding: AppStyles.page_padding}} contentContainerStyle={{paddingBottom:50}} keyboardShouldPersistTaps='handled'>
                    {props.children}
                </ScrollView>
            </KeyboardAvoidingView>
        )
    } else {
        return (
            <ScrollView style={{padding: AppStyles.page_padding}} keyboardShouldPersistTaps='handled'>
                {props.children}
            </ScrollView>
        )
    }
};

FormBody.defaultProps = {
    handleKeyboard: true,
}

export default FormBody
