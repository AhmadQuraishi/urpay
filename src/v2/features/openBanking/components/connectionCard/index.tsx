import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import CellView from 'src/v2/components/molecules/cellView';
import KeyValCellView from 'src/v2/components/molecules/KeyValCellView';
import Text from 'src/v2/components/atoms/text';
import Divider from 'src/v2/components/atoms/divider';
import {DIVIDER_TYPES} from 'src/v2/components/atoms/divider/constants';
import type {ConsentListItem} from '../../types';
import {useController} from './controller';
import styles from './styles';

export interface IConnectionCardProps {
  item: ConsentListItem;
  isConnectedAccounts?: boolean;
  onPress?: (item: ConsentListItem) => void;
}

// Ported from legacy ConnectionList — single connection/consent card: bank logo + name +
// status pill + Manage button, followed by created/expiry/last-updated rows.
const ConnectionCard: React.FC<IConnectionCardProps> = ({
  item,
  isConnectedAccounts = false,
  onPress,
}) => {
  const viewStyle = useStyle(styles);
  const {
    avatar,
    manageButton,
    statusLabel,
    statusColor,
    maskedAccountNumber,
    showCreatedRow,
    showEndRow,
    createdDate,
    endDate,
    lastUpdatedTitle,
    lastUpdatedValue,
    onCardPress,
  } = useController({item, isConnectedAccounts, onPress});

  return (
    <Card style={viewStyle.card} onPress={onCardPress}>
      <CellView
        id={item.consentId}
        contentStyle={viewStyle.cellContent}
        avatar={avatar}
        title={item.ttpName}
        subtitleCustomComponent={
          <Text
            label={statusLabel}
            textSize="XS"
            weight="medium"
            color={statusColor}
            style={viewStyle.tagRow}
          />
        }
        button={manageButton}
        noBorderRadius
      />
      <Divider
        type={DIVIDER_TYPES.CELL_DIVIDER}
        style={viewStyle.divider}
      />
      <View>
        {maskedAccountNumber ? (
          <KeyValCellView
            id={`${item.consentId}-account`}
            title={{key: 'neopWallet&Vas.OpenBMain.Label1'}}
            subtitle={maskedAccountNumber}
          />
        ) : null}
        {showCreatedRow ? (
          <KeyValCellView
            id={`${item.consentId}-created`}
            title={{key: 'neopWallet&Vas.ConsentStat.Label5'}}
            subtitle={createdDate}
          />
        ) : null}
        {showEndRow ? (
          <KeyValCellView
            id={`${item.consentId}-end`}
            title={{key: 'OB.AISDashboard.Label2'}}
            subtitle={endDate}
          />
        ) : null}
        <KeyValCellView
          id={`${item.consentId}-updated`}
          title={lastUpdatedTitle}
          subtitle={lastUpdatedValue}
        />
      </View>
    </Card>
  );
};

export default React.memo(ConnectionCard);
