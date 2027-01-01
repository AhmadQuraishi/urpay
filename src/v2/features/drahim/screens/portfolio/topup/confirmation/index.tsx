import React, { memo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import useTopupConfirmationController from './controller';
import styles from './styles';

const DrahimTopupConfirmation: React.FC = () => {
  const { maskedIban, portfolioName, amountDetailsData, onConfirm } = useTopupConfirmationController();
  const viewStyle = useStyle(styles);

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
        },
      }}
      style={viewStyle.container}
    >
      <CardDetails
        header={{ label: { key: 'neopWallet&Vas.TopUp.Section1' } }}
        cellType="keyValCellView"
        data={[
          { id: 'from', title: { key: 'neopWallet&Vas.ConfReq.Label1' }, subtitle: maskedIban },
          { id: 'to', title: { key: 'neopWallet&Vas.ConfReq.Label2' }, subtitle: portfolioName },
        ]}
      />

      <CardDetails
        header={{ label: { key: 'neopWallet&Vas.TopUp.Section2' } }}
        cellType="keyValCellView"
        data={amountDetailsData}
      />
    </ScreenWithScroll>
  );
};

export default memo(DrahimTopupConfirmation);
