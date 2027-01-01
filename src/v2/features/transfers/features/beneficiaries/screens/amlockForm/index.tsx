import React from 'react';
import {useTranslation} from 'react-i18next';
import useController from './useController';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import {InfoCard} from 'src/components/InfoCard';

const AmlockFormScreen = () => {
  const {formConfig, handleSubmit, loading} = useController();
  const {t} = useTranslation();

  if (loading) {
    return null;
  }

  return (
    <ScreenWithForm
      formConfig={formConfig}
      onSubmit={handleSubmit}
      submitButtonLabel={{key: 'Save.Button'}}
      headerProps={{
        headerLabel: {key: 'IntTransfer.Details1.Header'},
        closeIndicator: 'POP',
      }}
    >
      <InfoCard
        withIcon={true}
        message={t('IntTransfer.Details1.Hint')}
      />
    </ScreenWithForm>
  );
};

export default React.memo(AmlockFormScreen);
