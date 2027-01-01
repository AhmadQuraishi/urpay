import React, { useRef } from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import { IScreenWithFormRef } from 'src/v2/components/templates/screens/screenWithForm/types';
import { useKidKYCController } from './controller';
import { IKidKYC } from './types';
import { useNavigation } from '@react-navigation/core';

const KidKYC: React.FC<IKidKYC> = () => {
  const formRef = useRef<IScreenWithFormRef>(null);
  const navigation = useNavigation()
  const {
    formConfig,
    fetchData,
    onSubmit,
    onDonePress,
    isSuccess,
    isDone,
    isDormant,
  } = useKidKYCController(formRef);

  if (isSuccess) {
    return (
      <ScreenWithSuccess
        titleLabel={{ key: 'family.thankYou' }}
        messageLabel={{ key: 'Family.Finish.SuccessMsg' }}
        primaryButton={{
          label: { key: 'general.home' },
          onCustomPress: onDonePress,
          loading: isDone,
        }}
      />
    );
  }

  return (
    <ScreenWithForm
      ref={formRef}
      formConfig={formConfig}
      fetchData={fetchData}
      onSubmit={onSubmit}
      headerProps={{
        closeIndicator: navigation.canGoBack() ? "POP" : "NONE",
        headerLabel: { key: 'Family.Info.Header' }
      }}
      subTitleLabel={{
        key: isDormant
          ? 'LoginReg.Reactivate.Description'
          : 'Family.Info.Description',
      }}
      pageCloseIndicator="POP"
      submitButtonLabel={{ key: 'Update.Button' }}
    />
  );
};

export default React.memo(KidKYC);
