import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import CellView from 'src/v2/components/molecules/cellView';
import Title from 'src/v2/components/atoms/title';
import type {ConsentData} from '../consentDetailsBody/types';
import {useController} from './controller';
import styles from './styles';

export interface ISharedAccountCardProps {
  data: ConsentData;
  // Renders the "shared account" section title above the card.
  showTitle?: boolean;
}

const SharedAccountCard: React.FC<ISharedAccountCardProps> = ({
  data,
  showTitle = false,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const {maskedAccount} = useController(data);

  const card = (
    <CellView
      id="shared-account"
      avatar={{
        iconName: 'URPayLogoPic',
        backgroundColor: AppStylesV2.background_action,
        size: 'small',
      }}
      title={{key: 'neopWallet&Vas.OpenBMain.Label1'}}
      subtitle={maskedAccount}
      cellViewStyle={viewStyle.accountCard}
    />
  );

  if (!showTitle) {
    return card;
  }

  return (
    <View style={viewStyle.panelContainer}>
      <Title
        textSize="L"
        weight="bold"
        label={{key: 'neopWallet&Vas.OBSharedAcc.Section'}}
      />
      {card}
    </View>
  );
};

export default React.memo(SharedAccountCard);
