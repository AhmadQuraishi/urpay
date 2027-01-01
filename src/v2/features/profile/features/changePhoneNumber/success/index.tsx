import { useSelector } from 'react-redux';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import { getUserTierDetails } from 'urpay/redux/redux.selectors';
import AppContext from 'urpay/utils/AppContext';
import React from 'react';
import { useChangeMobileSuccessController } from 'src/v2/features/changeMobileNumber/screens/changeMobileSuccess/useController.ts';

const getMessageKey = (isKid: boolean, tierCode?: string): string => {
  const isKidLike = isKid || tierCode === 'PARENT';
  if (isKidLike || tierCode === 'FAMILY') {
    return 'FamilyW.NumberUp.Descriptionn';
  }
  if (tierCode === 'DEFAULT') {
    return 'Login.UpdateNumber.Success';
  }
  return 'LoginNafathjVerify.Success.Des';
};

const ChangePhoneNumberSuccess: React.FC = () => {
  const isKid = AppContext.isKidMode();
  const tierDetails = useSelector(getUserTierDetails);

  const messageKey = getMessageKey(isKid, tierDetails?.code);

  const { goHome } = useChangeMobileSuccessController();

  return (
    <ScreenWithSuccess
      titleLabel={{ key: 'LoginNafathjVerify.Success.Title' }}
      messageLabel={{ key: messageKey }}
      primaryButton={{
        label: { key: 'General.Done' },
        onCustomPress: goHome,
      }}
    />
  );
};

export default React.memo(ChangePhoneNumberSuccess);
