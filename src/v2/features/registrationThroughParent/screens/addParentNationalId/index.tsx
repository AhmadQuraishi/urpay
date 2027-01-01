import React from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';

const AddParentNationalId = () => {
  const {formConfig, initialValues, handleSubmit} = useController();

  return (
    <ScreenWithForm
      formConfig={formConfig}
      initialValues={initialValues}
      onSubmit={handleSubmit}
      headerLabel={{key: 'Login.ParentVer.Title'}}
      subTitleLabel={{key: 'Login.ParentVer.Description'}}
      pageCloseIndicator="POP"
      submitButtonLabel={{key: 'General.Next'}}
    />
  );
};

export default React.memo(AddParentNationalId);
