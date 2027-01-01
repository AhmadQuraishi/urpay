import React, { useRef } from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import { useKYCFormController } from './controller';
import { IKYCForm } from './types';
import { IScreenWithFormRef } from 'src/v2/components/templates/screens/screenWithForm/types';
import AppContext, { JUST_FINISHED_REGISTRATION } from 'urpay/utils/AppContext';
import { useNavigation } from '@react-navigation/native';

const KYCForm: React.FC<IKYCForm> = () => {
  const formRef = useRef<IScreenWithFormRef>(null);
  const { formConfig, fetchData, onSubmit, onFieldChange, isExpiredIdKYC, canGoBack} =
    useKYCFormController(formRef);

  return (
    <ScreenWithForm
      ref={formRef}
      formConfig={formConfig}
      fetchData={fetchData}
      onSubmit={onSubmit}
      onFieldChange={onFieldChange}
      headerLabel={{ key: 'KYC.KYC' }}
      subTitleLabel={{ key: 'neopDashboard.Info.Description' }}
      pageCloseIndicator={canGoBack ? "POP" : "NONE"}
      submitButtonLabel={{ key: isExpiredIdKYC ? 'Update.Button' : 'KYC.submit' }}
    />
  );
};

export default React.memo(KYCForm);
