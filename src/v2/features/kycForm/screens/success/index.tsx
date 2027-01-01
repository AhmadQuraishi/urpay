import React, { useState } from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import { useAuthController } from 'src/v2/hooks/useAuthController';

export const KycResult = () => {
  const { navigationAction, navigationProcess } = useAuthController();


  return (
    <ScreenWithSuccess
      titleLabel={{ key: 'family.thankYou' }}
      messageLabel={{
        key: 'Login.SuccessInfo.Description',
      }}
      primaryButton={{
        label: { key: 'general.home' },
        onCustomPress: navigationAction,
        loading: navigationProcess,
      }}
    />
  );
};
