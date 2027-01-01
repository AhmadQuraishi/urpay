import React from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import {Util} from 'urpay/utils';
import {View} from 'react-native';
import {useSuccessController} from 'src/features/authentication/registration/useSuccessController';
import {
  AppleWalletModule,
  SPayModule,
} from 'src/v2/features/cards/screens/dashboard/components';
import useCardsDashboardController from 'src/v2/features/cards/screens/dashboard/controller';

const CardIssuanceInRegistrationSuccess: React.FC = () => {
  const {buttonAction, loading} = useSuccessController();

  useCardsDashboardController({index: 0});

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={{key: 'AddWallet.SuccessMsg'}}
      primaryButton={{label: {key: 'General.Done'}, onCustomPress: buttonAction}}
      loading={loading}>
      <View style={{marginTop: 20}}>
        {Util.Functions.IsIOS() ? <AppleWalletModule /> : <SPayModule />}
      </View>
    </ScreenWithSuccess>
  );
};

export default React.memo(CardIssuanceInRegistrationSuccess);
