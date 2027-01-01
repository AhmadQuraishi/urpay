import React from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';

const NotesScreen: React.FC = () => {
  const {formConfig, handleSubmit, initialValues} = useController();

  return (
    <ScreenWithForm
      formConfig={formConfig}
      initialValues={initialValues}
      onSubmit={handleSubmit}
      headerLabel={{key: 'neopMoneyReq.NewReq.Header'}}
      submitButtonLabel={{key: 'ReqMoney.AddMoney4.PrimaryButton'}}
      pageCloseIndicator="POP"
    />
  );
};

export default React.memo(NotesScreen);
