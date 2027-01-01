import React, {useRef, useState, useEffect, useMemo, useCallback} from 'react';
import {KeyboardAvoidingView, Platform, View} from 'react-native';
import Screen from '../screen';
import FormBuilder, {IFormBuilderRef} from '../../../organisms/formBuilder';
import {IScreenWithFormProps, IScreenWithFormRef} from './types';
import ScreenWithScroll from '../screenWithScroll';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';

function ScreenWithForm<T>(
  {
    // Form configuration
    formConfig,

    // Data fetching
    fetchData,
    fetchFormConfig,
    // Form handlers
    onSubmit,
    onValidityChange,
    onSubmittingChange,
    onFieldChange,

    // Form state
    initialValues: externalInitialValues,
    computedFields,

    errorView,
    loadingView,

    headerLabel,
    subTitleLabel,
    pageCloseIndicator,
    submitButtonLabel,

    ...rest
  }: IScreenWithFormProps<T>,
  ref: React.ForwardedRef<IScreenWithFormRef>
) {
  const formRef = useRef<IFormBuilderRef>(null);

  // Local state
  const [isFormValid, setIsFormValid] = useState(false);
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<any | null>(null);
  const [fetchedData, setFetchedData] = useState<T | null>(null);
  const [fetchedFormConfig, setFetchedFormConfig] = useState<FormConfig | null>(
    formConfig || null
  );
  // Computed initial values (fetched data takes precedence over external)
  const computedInitialValues = fetchedData || externalInitialValues;
  const computedFormConfig = fetchedFormConfig || formConfig;

  useEffect(() => {
    // Update fetchedFormConfig when formConfig prop changes
    // This allows dynamic updates (e.g., loaded options) to be reflected
    if (formConfig) {
      setFetchedFormConfig(formConfig);
    }
  }, [formConfig]);
  // Handle form validity change
  const handleValidityChange = useCallback(
    (isValid: boolean) => {
      setIsFormValid(isValid);
      onValidityChange?.(isValid);
    },
    [onValidityChange]
  );

  // Handle form submitting change
  const handleSubmittingChange = useCallback(
    (isSubmitting: boolean) => {
      setIsFormSubmitting(isSubmitting);
      onSubmittingChange?.(isSubmitting);
    },
    [onSubmittingChange]
  );

  // Handle form submission
  const handleSubmit = useCallback(
    async (values?: any) => {
      await onSubmit(values);
    },
    [onSubmit]
  );

  // Fetch form config effect
  useEffect(() => {
    if (fetchFormConfig) {
      const loadFormConfig = async () => {
        try {
          setIsLoading(true);
          setError(null);
          const config = await fetchFormConfig();
          setFetchedFormConfig(config);
        } catch (err) {
          setError(err);
        } finally {
          setIsLoading(false);
        }
      };

      loadFormConfig();
    }
  }, [fetchFormConfig]);

  // Fetch data effect
  useEffect(() => {
    if (fetchData) {
      const loadData = async () => {
        try {
          setIsLoading(true);
          setError(null);
          const data = await fetchData();
          setFetchedData(data);
        } catch (err) {
          setError(err);
        } finally {
          setIsLoading(false);
        }
      };

      loadData();
    }
  }, [fetchData]);

  const renderContent = useMemo(() => {
    if (isLoading) {
      return loadingView || <View />;
    } else if (error) {
      return errorView || <View />;
    } else if (!computedFormConfig) {
      // Config not loaded yet, show loading
      return loadingView || <View />;
    } else {
      return (
        <FormBuilder
          ref={formRef}
          config={computedFormConfig}
          onSubmit={handleSubmit}
          initialValues={computedInitialValues}
          computedFields={computedFields}
          onValidityChange={handleValidityChange}
          onSubmittingChange={handleSubmittingChange}
          onFieldChange={onFieldChange}
        />
      );
    }
  }, [
    isLoading,
    error,
    loadingView,
    errorView,
    computedFormConfig,
    computedInitialValues,
    handleSubmit,
    handleValidityChange,
    handleSubmittingChange,
  ]);

  // Expose ref methods
  React.useImperativeHandle(
    ref,
    () => ({
      formRef,
      submitForm: () => formRef.current?.submitForm(),
      isFormValid,
      isFormSubmitting: isFormSubmitting,
    }),
    [isFormValid, isFormSubmitting]
  );

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: headerLabel,
        subTitleLabel: subTitleLabel,
        closeIndicator: pageCloseIndicator,
      }}
      {...rest}
      enableKeyboardAvoidance={true}
      footerProps={{
        primaryButton: {
          label: submitButtonLabel || {key: 'general.submit'},
          onPress: () => formRef.current?.submitForm(),
          disabled: !isFormValid,
          loading: isFormSubmitting,
        },
        ...rest.footerProps,
      }}>
      {renderContent}
      {rest.children}
    </ScreenWithScroll>
  );
}

export default React.forwardRef<IScreenWithFormRef, IScreenWithFormProps<any>>(
  ScreenWithForm
);
