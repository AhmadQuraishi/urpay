import React, { memo } from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { useTheme } from 'src/Theme/useTheme';
import useWithdrawConfirmationController from './controller';

const DrahimWithdrawConfirmation: React.FC = () => {
  const { AppStylesV2 } = useTheme();
  const { amount, maskedIban, onConfirm, isSubmitting } = useWithdrawConfirmationController();

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'BOTH',
        headerLabel: { key: 'neopWallet&Vas.RevConf.Header' },
      }}
      footerProps={{
        primaryButton: {
          label: {key:"Confirm.Button"},
          onPress: onConfirm,
          loading: isSubmitting,
        },
      }}
      style={{ gap: 16, marginTop: 8 }}
    >
      <CardDetails
        header={{ label: { key: 'neopWallet&Vas.RevConf.Section1' } }}
        data={[
          {
            id: 'current-account',
            avatar: { iconName: 'Investment', backgroundColor: AppStylesV2.background_light_accent },
                      title: { key: 'neopWallet&Vas.RevConf.Label1' },
            subtitle: maskedIban,
          },
        ]}
      />

      <CardDetails
        header={{ label: {key:"neopWallet&Vas.RevConf.Section2"} }}
        cellType="keyValCellView"
        data={[{ id: 'withdrawalAmount', title: {key:"neopWallet&Vas.RevConf.Label2"}, amount }]}
      />
    </ScreenWithScroll>
  );
};

export default memo(DrahimWithdrawConfirmation);
