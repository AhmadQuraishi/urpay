import React from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';

const EnterKidName = () => {
  const {formConfig, initialValues, handleSubmit, submitButtonLabel} =
    useController();

  return (
    <ScreenWithForm
      formConfig={formConfig}
      initialValues={initialValues}
      onSubmit={handleSubmit}
      headerLabel={{key: 'family.enterName'}}
      subTitleLabel={{key: 'family.messages.enterName'}}
      pageCloseIndicator="POP"
      submitButtonLabel={submitButtonLabel}
    />
  );
};

export default React.memo(EnterKidName);
