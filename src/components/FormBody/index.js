// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import KeyboardAvoidingView from "../KeyboardAvoidingView";
import PageContainer from "../PageContainer";


const FormBody = (props: { children: * }): * => {
    return (
        <KeyboardAvoidingView>
            <PageContainer>
                <ScrollView style={{padding:30}} keyboardShouldPersistTaps='handled'>
                    {props.children}
                </ScrollView>
            </PageContainer>
        </KeyboardAvoidingView>
    );
};

export default FormBody
