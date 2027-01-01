import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import FormBuilder from 'src/v2/components/organisms/formBuilder';
import useController from './useController';

const MoneygramAmend = () => {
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
        headerLabel: {key: 'IntTransfer.BeneficiaryDetails.Header'},
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'Update2.Button'},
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

export default React.memo(MoneygramAmend);

