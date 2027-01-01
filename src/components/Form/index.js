// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { Formik } from 'formik';

type Props = {
  initialValues: any,
  onSubmit: *,
  enableReinitialize?: boolean,
  validateSchema?: () => void,
  validateOnMount?: boolean,
  innerRef?: any,
  children: any,
};

export const Form = (props: Props): React.Node => {
  return (
    <Formik
      {...getTestId('Formik.efbb2867-19f4-46c9-ab4e-a1f73c440eb5')}
      innerRef={props.innerRef}
      initialValues={props.initialValues}
      enableReinitialize={props.enableReinitialize}
      validateOnMount={props.validateOnMount}
      onSubmit={props.onSubmit}
      validationSchema={props.validateSchema}>
      {props.children}
    </Formik>
  );
};
