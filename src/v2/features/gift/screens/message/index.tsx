import React from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';

const MessageScreen: React.FC = () => {
  const {formConfig, initialValues, onSubmit} = useController();

  return (
    <ScreenWithForm
      formConfig={formConfig}
      initialValues={initialValues}
      onSubmit={onSubmit}
      headerLabel={{key: 'neopGifts.Message.Title'}}
      subTitleLabel={{key: 'neopGifts.Message.Description'}}
      pageCloseIndicator="POP"
      submitButtonLabel={{key: 'General.Next'}}
      enableKeyboardAvoidance={true}
    />
  );
};

export default React.memo(MessageScreen);
