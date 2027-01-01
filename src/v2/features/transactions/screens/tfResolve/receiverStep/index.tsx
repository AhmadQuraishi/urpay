import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import FormBuilder from 'src/v2/components/organisms/formBuilder';
import useController from './useController';

const ReceiverInfoStep = () => {
  const {
    formConfig,
    initialValues,
    formRef,
    handleSubmit,
    isFormValid,
    setIsFormValid,
    loading,
  } = useController();

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'LocalTransfer.BeneficiaryDet.Header'},
        subTitleLabel: {key: 'LocalTransfer.BeneficiaryDet.Section'},
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'Submit.Button'},
          onPress: () => formRef.current?.submitForm(),
          disabled: !isFormValid || loading,
          loading: loading,
        },
      }}>
      <FormBuilder
        ref={formRef}
        config={formConfig}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        onValidityChange={setIsFormValid}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(ReceiverInfoStep);

