import React from 'react';
import { useTranslation } from 'react-i18next';

import Tags from 'src/components/TagsV3';
import { useStyle } from 'src/Theme/useStyle';

import style from './styles';
import type { OrderStatusTypes } from './types';

const SHIPMENT_STATUS = {
  DELIVERED: 'delivered',
  NEW_OR_CONFIRMED: ['new','confirmed'],
};

// Regex pattern to match all variations of "OUT FOR DELIVERY"
const isOutForDelivery = (status) => 
  status && /out\s*[_-]?(for|of)\s*[_-]?delivery|out(for|of)delivery/i.test(status);

const normalize = (value: ?string): string =>
  value?.toLowerCase()?.trim() ?? '';

const MarketPlaceOrderStatus = ({
  status,
  shipmentStatuses = [],
}: OrderStatusTypes) => {
  const { t } = useTranslation();
  const styles = useStyle(style);
  const STATUS_MAPPING = {
    processing: 'processing',
    canceled: 'canceled',
    refunded: 'refunded',
    complete:'completed',
    'offline-refunded': 'refunded',
    'online-part-refunded': 'partiallyRefunded',
    'offline-part-refunded': 'partiallyRefunded',
    completed: 'completed',
    inprogress: 'inProgress',
    'in-progress': 'inProgress',
  };
  const CUSTOM_TAG_CONFIGS = {
    partiallyRefunded: {
      iconName: 'TagPartiallyRefunded',
      styleKey: 'partiallyRefundedStyle',
      textKey: t('General.Tags.PartiallyRefunded', 'PartiallyRefunded'),
    },
    placed: {
      iconName: 'TagPending',
      styleKey: 'processingStyle',
      textKey: t('General.Tags.Placed', 'Placed'),
    },
    inProgress: {
      iconName: 'TagPending',
      styleKey: 'inProgressStyle',
      textKey: t('General.Tags.InProgress', 'InProgress'),
    },
    processing: {
      iconName: 'TagPending',
      styleKey: 'inProgressStyle',
      textKey: t('General.Tags.Processing', 'Processing'),
    },
    refunded: {
      iconName: 'TagCompleted',
      styleKey: 'refundedStyle',
      textKey: t('General.Tags.Refunded', 'Refunded'),
    },
  };

  const normalizedStatus = normalize(status);
  let uiStatus = STATUS_MAPPING[normalizedStatus] || '';

  const getCompleteStatus = (): string => {
    if (!shipmentStatuses.length) {
      return STATUS_MAPPING.completed;
    }

    const normalizedShipments = shipmentStatuses.map(normalize);

    const isAllDelivered = normalizedShipments.every(
      (s) => String(s).toLowerCase() === SHIPMENT_STATUS.DELIVERED
    );
    if (isAllDelivered) {
      return STATUS_MAPPING.completed;
    }

    // Use the regex pattern to check for out for delivery status
    const isAnyOutForDelivery = normalizedShipments.some((s) => 
      isOutForDelivery(s)
    );
    if (isAnyOutForDelivery) {
      return CUSTOM_TAG_CONFIGS?.inProgress?.textKey;
    }

    const isAllNewOrConfirmed = normalizedShipments.every((s) =>
      SHIPMENT_STATUS.NEW_OR_CONFIRMED.includes( String(s).toLowerCase())
    );
    if (isAllNewOrConfirmed) {
      return CUSTOM_TAG_CONFIGS.placed.textKey;
    }

    return STATUS_MAPPING.completed;
  };

  if (uiStatus === STATUS_MAPPING.completed) { 
    uiStatus = getCompleteStatus();
  } else {
    uiStatus = CUSTOM_TAG_CONFIGS[uiStatus]?.textKey ?? uiStatus;
  }

  const tagConfigEntry = Object.entries(CUSTOM_TAG_CONFIGS).find(
    ([, value]) => value.textKey === uiStatus
  );

  const config = tagConfigEntry?.[1] ?? {};
  const tagStyle = config.styleKey ? styles[config.styleKey] : undefined;
  return (
    <Tags
      type={uiStatus?.toLowerCase()}
      withIcon
      overridedIconName={config.iconName}
      overridedStyle={tagStyle}
    />
  );
};

export default MarketPlaceOrderStatus;