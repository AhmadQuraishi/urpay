import * as React from 'react';
import { Formik, FormikHelpers, FormikProps, FormikValues } from 'formik';
import * as Yup from 'yup';

interface Props<T extends FormikValues> {
  initialValues: T;
  onSubmit: (
    values: T,
    formikHelpers?: FormikHelpers<T>
  ) => void | Promise<void>;
  enableReinitialize?: boolean;
  validationSchema?: Yup.AnySchema;
  innerRef?: React.Ref<FormikProps<T>>;
  validateOnChange?: boolean;
  validateOnMount?: boolean;
  invalidateOnBlur?: boolean;
  children:
  | React.ReactNode
  | ((formikProps: FormikProps<T>) => React.ReactNode);
}

const Form = <T extends FormikValues>({
  initialValues,
  onSubmit,
  enableReinitialize = false,
  validationSchema,
  innerRef,
  validateOnChange = true,
  validateOnMount = true,
  invalidateOnBlur = true,
  children,
}: Props<T>) => {
  if (!initialValues) {
    console.warn('Form: initialValues is required');
    return null;
  }

  return (
    <Formik
      innerRef={innerRef}
      initialValues={initialValues}
      enableReinitialize={enableReinitialize}
      onSubmit={onSubmit}
      validateOnChange={validateOnChange}
      validateOnMount={validateOnMount}
      invalidateOnBlur={invalidateOnBlur}
      validationSchema={validationSchema}>
      {children}
    </Formik>
  );
};

export default React.memo(Form) as typeof Form;
