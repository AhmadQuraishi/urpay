import React, {useMemo} from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import {FIELD_TYPES, VALIDATION_TYPES} from 'src/v2/components/organisms/formBuilder/constants';
import useController from './useController';

const UnsavedNumberScreen: React.FC = () => {
  const {formConfig, onSubmit} = useController();

  return (
    <ScreenWithForm
      formConfig={formConfig}
      onSubmit={onSubmit}
      headerLabel={{key: 'neopRemit.ToTran.Title2'}}
      subTitleLabel={{key: 'neopRemit.ToTran.Des2'}}
      pageCloseIndicator="POP"
      submitButtonLabel={{key: 'General.Next'}}
    />
  );
};

export default React.memo(UnsavedNumberScreen);
