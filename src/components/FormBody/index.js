// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import KeyboardAvoidingView from "../KeyboardAvoidingView";
import PageContainer from "../PageContainer";
import {AppStyles} from "../../App.style";


const FormBody = (props: { children: * }): * => {
    return (
        <KeyboardAvoidingView>
            <PageContainer>
                <ScrollView style={{padding:AppStyles.page_padding}} keyboardShouldPersistTaps='handled'>
                    {props.children}
                </ScrollView>
            </PageContainer>
        </KeyboardAvoidingView>
    );
};

export default FormBody
