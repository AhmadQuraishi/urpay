import React, {forwardRef, useEffect, useRef} from 'react';
import {Formik, FormikProps, FormikValues} from 'formik';
import * as Yup from 'yup';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {IScreenProps, ScreenRef} from '../screen';
import {LabelTranslationType} from 'src/v2/components/atoms/text';

interface IScreenWithFormikProps<T extends FormikValues>
  extends Omit<IScreenProps, 'footerProps' | 'children'> {
  initialValues: T;
  onSubmit: (values: T) => void | Promise<void>;
  validationSchema?: Yup.AnySchema;
  innerRef?: React.Ref<FormikProps<T>>;
  enableReinitialize?: boolean;
  footerProps?: Omit<
    NonNullable<IScreenProps['footerProps']>,
    'primaryButton'
  > & {
    primaryButton?: {
      label: LabelTranslationType;
      disabled?: boolean;
    };
  };
  children:
    | React.ReactNode
    | ((formikProps: FormikProps<T>) => React.ReactNode);
}

const useDebouncedValidate = <T,>(values: T, validateForm: () => void) => {
  const immediateIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
      validateForm();
    if (immediateIdRef.current != null) {
      clearTimeout(immediateIdRef.current);
    }
    immediateIdRef.current = setTimeout(() => {
      immediateIdRef.current = null;
      validateForm();
    }, 100);

    return () => {
      if (immediateIdRef.current != null) {
        clearTimeout(immediateIdRef.current);
        immediateIdRef.current = null;
      }
    };
    
  }, [values, validateForm]);
};

const ScreenWithFormik = <T extends FormikValues>(
  {
    initialValues,
    onSubmit,
    validationSchema,
    innerRef,
    enableReinitialize = true,
    children,
    footerProps,
    ...screenProps
  }: IScreenWithFormikProps<T>,
  ref: React.Ref<ScreenRef>
) => {
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={onSubmit}
      validationSchema={validationSchema}
      innerRef={innerRef}
      enableReinitialize={enableReinitialize}
      validateOnMount={true}
      validateOnChange={true}
      validateOnBlur={true}>
      {(formikProps) => {
        const {isValid, isSubmitting, handleSubmit, values, validateForm} = formikProps;

        useDebouncedValidate(values, validateForm);

        const primaryButton = footerProps?.primaryButton
          ? {
              ...footerProps.primaryButton,
              onPress: handleSubmit,
              disabled: !isValid || isSubmitting || footerProps.primaryButton.disabled,
              loading: isSubmitting,
            }
          : undefined;

        return (
          <ScreenWithScroll
            ref={ref}
            {...screenProps}
            enableKeyboardAvoidance
            footerProps={{
              ...footerProps,
              primaryButton,
            }}>
            {typeof children === 'function' ? children(formikProps) : children}
          </ScreenWithScroll>
        );
      }}
    </Formik>
  );
};

export default forwardRef(ScreenWithFormik) as <T extends FormikValues>(
  props: IScreenWithFormikProps<T> & {ref?: React.Ref<ScreenRef>}
) => React.ReactElement;
