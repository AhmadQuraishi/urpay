// @flow
import * as React from 'react';
import {KeyboardAvoidingView, Platform} from "react-native";
import {Formik} from 'formik';


type Props = {
    initialValues: any,
    onSubmit: *,
    validateSchema: ()=>void,
};

export const Form = (props: Props) => {
    return (
        <Formik initialValues={props.initialValues} onSubmit={props.onSubmit} validationSchema={props.validateSchema}>
                {props.children}
        </Formik>
    );
};
