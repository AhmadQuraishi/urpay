import React, {
  useMemo,
  useCallback,
  forwardRef,
  useImperativeHandle,
  useEffect,
  useRef,
} from 'react';
import {FormikProps, FormikHelpers} from 'formik';
import {View} from 'react-native';
import {IFormBuilderProps} from './types';
import {ValidationSchemaBuilder} from './utils/validationBuilder';
import {DependencyResolver} from './utils/dependencyResolver';
import FormSection from './formSection';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Title from '../../atoms/title';
import SubTitle from '../../atoms/subTitle';
import Form from '../../atoms/form';

export interface IFormBuilderRef {
  submitForm: () => void;
  isSubmitting: boolean;
  isValid: boolean;
  setFieldValue: (fieldName: string, value: any) => void;
  setFieldTouched: (fieldName: string, touched?: boolean) => void;
}

const FormBuilder = forwardRef<IFormBuilderRef, IFormBuilderProps>(
  (
    {
      config,
      onSubmit,
      initialValues,
      onValidityChange,
      onSubmittingChange,
      onFieldChange,
      onCountryFieldChange,
      computedFields = [],
    },
    ref
  ) => {
    const previousValuesRef = useRef<any>(initialValues);

    const viewStyles = useStyle(styles);

    // ─── Stable refs for callback props ───
    // These refs always hold the latest callback without causing re-renders
    const formikRef = useRef<FormikProps<any>>(null);
    const onFieldChangeRef = useRef(onFieldChange);
    onFieldChangeRef.current = onFieldChange;
    const onCountryFieldChangeRef = useRef(onCountryFieldChange);
    onCountryFieldChangeRef.current = onCountryFieldChange;
    const onValidityChangeRef = useRef(onValidityChange);
    onValidityChangeRef.current = onValidityChange;
    const onSubmittingChangeRef = useRef(onSubmittingChange);
    onSubmittingChangeRef.current = onSubmittingChange;
    const computedFieldsRef = useRef(computedFields);
    computedFieldsRef.current = computedFields;

    // ─── Stable callbacks that never change identity ───
    // These route through formikRef so they always use the latest Formik instance
    // without creating new function references on each render
    const stableSetFieldValue = useCallback(
      (fieldName: string, value: any) => {
        formikRef.current?.setFieldValue(fieldName, value);
        onFieldChangeRef.current?.(fieldName, value);
      },
      []
    );

    const stableSetFieldTouched = useCallback(
      (fieldName: string, touched?: boolean) => {
        formikRef.current?.setFieldTouched(fieldName, touched);
      },
      []
    );

    // Build validation schema
    const validationSchema = useMemo(() => {
      const allFields = config.sections.flatMap((section) => section.fields);
      return ValidationSchemaBuilder.buildSchema(allFields!);
    }, [config.sections]);

    // Get initial values
    const formInitialValues = useMemo(() => {
      if (initialValues) {
        return initialValues;
      }

      const allFields = config.sections.flatMap((section) => section.fields);
      return DependencyResolver.getInitialValues(allFields);
    }, [config, initialValues]);

    const handleSubmit = useCallback(
      async (values: any, formikHelpers?: FormikHelpers<any>) => {
        if (formikHelpers) {
          formikHelpers.setSubmitting(true);
        }
        try {
          if (onSubmit) {
            await onSubmit(values);
          } else if (config.onSubmit) {
            await config.onSubmit(values);
          }
        } catch (error) {
          throw error;
        } finally {
          if (formikHelpers) {
            formikHelpers.setSubmitting(false);
          }
        }
      },
      [onSubmit, config]
    );

    // Sort sections by order
    const sortedSections = useMemo(() => {
      return [...config.sections].sort((a, b) => a.order - b.order);
    }, [config.sections]);

    return (
      <View style={viewStyles.container}>
        <Form
          key={config.id}
          innerRef={formikRef}
          validateOnChange={true}
          invalidateOnBlur={true}
          validateOnMount={true}
          enableReinitialize={true}
          initialValues={formInitialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}>
          {(formikProps: FormikProps<any>) => {
            useEffect(() => {
              onValidityChangeRef.current?.(formikProps.isValid);
            }, [formikProps.isValid]);

            useEffect(() => {
              onSubmittingChangeRef.current?.(formikProps.isSubmitting);
            }, [formikProps.isSubmitting]);

            // Computed fields effect
            useEffect(() => {
              const currentComputedFields = computedFieldsRef.current;
              if (
                !currentComputedFields ||
                currentComputedFields.length === 0
              ) {
                return;
              }

              currentComputedFields.forEach(({watchFields, compute}) => {
                const shouldRecompute = watchFields.some(
                  (field) =>
                    formikProps.values[field] !==
                    previousValuesRef.current[field]
                );

                if (shouldRecompute) {
                  const newValues = compute(formikProps.values);
                  if (newValues && typeof newValues === 'object') {
                    Object.entries(newValues).forEach(([field, value]) => {
                      if (formikProps.values[field] !== value) {
                        formikProps.setFieldValue(field, value);
                      }
                    });
                  }
                }
              });

              previousValuesRef.current = formikProps.values;
            }, [formikProps.values]);

            // Expose ref methods
            useImperativeHandle(
              ref,
              () => ({
                submitForm: () => formikProps.handleSubmit(),
                setFieldValue: (fieldName: string, value: any) =>
                  formikProps.setFieldValue(fieldName, value),
                setFieldTouched: (fieldName: string, touched?: boolean) =>
                  formikProps.setFieldTouched(fieldName, touched),
                get isSubmitting() {
                  return formikProps.isSubmitting;
                },
                get isValid() {
                  return formikProps.isValid;
                },
              }),
              [formikProps]
            );
            return (
              <View style={viewStyles.form}>
                {/* Form Title */}
                {config.title && (
                  <View style={viewStyles.titleContainer}>
                    <Title label={{key: config.title}} />
                    {config.description && (
                      <SubTitle label={{key: config.description}} />
                    )}
                  </View>
                )}

                {sortedSections.map((section) => (
                  <FormSection
                    key={section.name}
                    section={section}
                    values={formikProps.values}
                    errors={formikProps.errors}
                    touched={formikProps.touched}
                    setFieldValue={stableSetFieldValue}
                    setFieldTouched={stableSetFieldTouched}
                  />
                ))}
              </View>
            );
          }}
        </Form>
      </View>
    );
  }
);

export default React.memo(FormBuilder);
