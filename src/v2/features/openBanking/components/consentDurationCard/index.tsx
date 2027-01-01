import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import {DISCLAMIER_TYPES} from 'src/v2/components/molecules/disclaimer/constants';
import DetailsCard from '../detailsCard';
import DurationRow from '../durationRow';
import ConsentPeriodTimeline from '../consentPeriodTimeline';
import type {ConsentData, ConsentDurationMode} from '../consentDetailsBody/types';
import {useController} from './controller';
import styles from './styles';

export interface IConsentDurationCardProps {
  data: ConsentData;
  mode: ConsentDurationMode;
  defaultExpanded: boolean;
}

const ConsentDurationCard: React.FC<IConsentDurationCardProps> = ({
  data,
  mode,
  defaultExpanded,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const {
    expiryDate,
    creationDate,
    expiryDateLabel,
    daysUntilExpiry,
    status,
    lastUpdate,
    statusUpdateDate,
  } = useController(data);

  return (
    <DetailsCard
      title={{key: 'DataSharing.Label2'}}
      chevronColor={AppStylesV2.button_action}
      defaultExpanded={defaultExpanded}>
      {mode === 'request' && (
        <>
          <DurationRow
            daysUntilExpiry={daysUntilExpiry}
            expiryDate={expiryDate}
          />
          {/* Disclaimer takes no style prop, so the spacing lives on a wrapper. */}
          <View style={viewStyle.warningNote}>
            <Disclaimer
              type={DISCLAMIER_TYPES.WARNING}
              message={{key: 'neopWallet&Vas.OpenReq.Hint'}}
              showCloseButton={false}
            />
          </View>
        </>
      )}
      {mode === 'timeline' && (
        <ConsentPeriodTimeline
          daysUntilExpiry={daysUntilExpiry}
          creationDate={creationDate}
          expiryDate={expiryDateLabel}
        />
      )}
      {mode === 'history' && (
        <DurationRow
          daysUntilExpiry={daysUntilExpiry}
          expiryDate={expiryDate}
          isHistory
          status={status}
          lastUpdate={lastUpdate}
          statusUpdateDate={statusUpdateDate}
        />
      )}
    </DetailsCard>
  );
};

export default React.memo(ConsentDurationCard);
