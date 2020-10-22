// @flow
import * as React from 'react';
import {Formik} from 'formik';


type Props = {
    initialValues: any,
    onSubmit: ()=>void,
    validate: ()=>void,
    validateSchema: ()=>void,
};

export const Form = (props: Props) => {
    return (
        <Formik initialValues={props.initialValues} onSubmit={props.onSubmit} validate={props.validate}
                validationSchema={props.validateSchema}>

            {props.children}
        </Formik>
    );
};
