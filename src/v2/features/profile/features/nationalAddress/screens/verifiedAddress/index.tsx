import React, { useRef, useState, useCallback, useEffect, useMemo } from "react";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import FormBuilder, { IFormBuilderRef } from "src/v2/components/organisms/formBuilder";
import Tags from "src/v2/components/atoms/tags";
import View from "src/v2/components/atoms/view";
import useController from "./controller";

interface IVerifiedAddressScreenProps {
    close?: () => void;
    onSubmit?: (values: any) => void;
    onAddressNotFound?: () => void;
}

const VerifiedAddressScreen: React.FC<IVerifiedAddressScreenProps> = ({ close, onSubmit, onAddressNotFound }) => {
    const {
      formConfig,
      onSubmitData,
      submitButtonLabel,
      isVerified,
      isRefreshing,
      onRefresh,
      isFirstStep,
    } = useController(close, onSubmit, onAddressNotFound);


    const formRef = useRef<IFormBuilderRef>(null);
    const [isFormValid, setIsFormValid] = useState(false);
    const [isFormSubmitting, setIsFormSubmitting] = useState(false);

    const handleValidityChange = useCallback((isValid: boolean) => {
        setIsFormValid(isValid);
    }, []);

    const handleSubmittingChange = useCallback((isSubmitting: boolean) => {
        setIsFormSubmitting(isSubmitting);
    }, []);

    const handleSubmit = useCallback(async (values?: any) => {
        await onSubmitData(values);
    }, [onSubmitData]);

    const headerRightComponent = useMemo(
        () =>
            isVerified ? (
                <Tags
                    type="COMPLETED"
                    IconName="TickCircle"
                    label={{ key: 'Verified.Status' }}
                />
            ) : undefined,
        [isVerified]
    );

    const handlePrimaryPress = useCallback(() => {
        if (isFirstStep) {
            // First step: skip Formik validation, call submit directly with current initial values
            onSubmitData(formConfig?.initialValues || {});
        } else {
            formRef.current?.submitForm();
        }
        setIsFormSubmitting(true)
    }, [isFirstStep, onSubmitData, formConfig?.initialValues]);

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'neopProfile.Address.Title' },
                subTitleLabel: { key: 'neopProfile.Address.Description' },
                closeIndicator: "POP",
                rightComponent: headerRightComponent,
            }}
            refreshable={true}
            isRefresh={isRefreshing}
            onRefresh={onRefresh}
            enableKeyboardAvoidance={true}
            footerProps={{
                primaryButton: {
                    label: submitButtonLabel,
                    onPress: handlePrimaryPress,
                    disabled: isFirstStep ? false : !isFormValid,
                    loading: isFormSubmitting,
                },
            }}
        >
            {formConfig ? (
                <FormBuilder
                    ref={formRef}
                    config={formConfig}
                    onSubmit={handleSubmit}
                    initialValues={formConfig.initialValues}
                    onValidityChange={handleValidityChange}
                    onSubmittingChange={handleSubmittingChange}
                />
            ) : (
                <View />
            )}
        </ScreenWithScroll>
    );
};

export default React.memo(VerifiedAddressScreen);
