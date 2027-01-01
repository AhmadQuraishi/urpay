import React from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';

const AddParentNumber = () => {
  const {formConfig, initialValues, handleSubmit} = useController();

  return (
    <ScreenWithForm
      formConfig={formConfig}
      initialValues={initialValues}
      onSubmit={handleSubmit}
      headerLabel={{key: 'Verification.ParentMN.Header'}}
      subTitleLabel={{key: 'Verification.ParentMN.Description'}}
      pageCloseIndicator="POP"
      submitButtonLabel={{key: 'General.Next'}}
    />
  );
};

export default React.memo(AddParentNumber);
