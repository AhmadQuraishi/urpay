import * as React from 'react';
import { memo } from 'react';
import DeliveryStatusBar from 'src/v2/components/molecules/deliveryStatusBar';
import { useDeliveryStatusController } from './controller';

const ICONS = ['CardV5', 'VehicleV3', 'TickV4'];

const CardDeliveryStatusBar = ({ vPan }) => {
  const { theme, dateString, reachedIndex } = useDeliveryStatusController({
    vPan,
  });

  if (!theme) {
    return null;
  }

  return (
    <DeliveryStatusBar
      titleLabel={{ key: 'neopCards.Track.Label' }}
      dateHintLabel={{ key: 'neopCards.Track.Hint' }}
      dateString={dateString}
      statusLabel={{ key: theme.statusKey }}
      statusColor={theme.status}
      statusBackgroundColor={theme.statusBg}
      activeColor={theme.color}
      inactiveColor={theme.inactive}
      steps={ICONS.length}
      icons={ICONS}
      reachedIndex={reachedIndex}
    />
  );
};

export default memo(CardDeliveryStatusBar);
