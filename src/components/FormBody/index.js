// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import KeyboardAvoidingView from '../KeyboardAvoidingView';
import PageContainer from '../PageContainer';
import {AppStyles} from '../../App.style';


const FormBody = (props: { children: *, handleKeyboard: boolean, backgroundColor: string, containerStyle: * }): * => {

    if (props.handleKeyboard === true) {
        return (
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <ScrollView style={{backgroundColor: props.backgroundColor}}
                            contentContainerStyle={[{padding: AppStyles.page_padding, paddingBottom: 100},props.containerStyle]}
                            keyboardShouldPersistTaps='handled'>
                    {props.children}
                </ScrollView>
            </KeyboardAvoidingView>
        );
    } else {
        return (
            <ScrollView style={{backgroundColor: props.backgroundColor}}
                        contentContainerStyle={[{padding: AppStyles.page_padding},props.containerStyle]}
                        keyboardShouldPersistTaps='handled'>
                {props.children}
            </ScrollView>
        );
    }
};

FormBody.defaultProps = {
    handleKeyboard: true,
    backgroundColor: AppStyles.body_bg_color_4,
};

export default FormBody;
