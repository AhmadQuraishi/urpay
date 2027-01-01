import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { useSelector } from 'react-redux';
import Tags, { TagsProps, TagType } from 'src/v2/components/atoms/tags';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import { getUserConsumerStatus } from 'urpay/redux/redux.selectors';
import { Util } from 'src/util';

interface IStatusTag {
  type: TagType;
  iconName: string;
  label: LabelTranslationType;
}

/**
 * Static appearance per consumer status. Kept at module scope so the object is
 * not rebuilt per render — the label is a translation key, so it stays correct
 * when the app language changes.
 */
const STATUS_TAGS: Record<string, IStatusTag> = {
  [Util.Constants.USER_STATUS.ACTIVE]: {
    type: 'COMPLETED',
    iconName: 'ConsumerStatusActive',
    label: { key: 'Active.Status' },
  },
  [Util.Constants.USER_STATUS.INACTIVE]: {
    type: 'DISABLED',
    iconName: 'ConsumerStatusInactive',
    label: { key: 'Inactive.Status' },
  },
  [Util.Constants.USER_STATUS.BLOCKED]: {
    type: 'CANCELED',
    iconName: 'ConsumerStatusBlocked',
    label: { key: 'Blocked.Status' },
  },
};

export interface IConsumerStatusTagProps {
  style?: StyleProp<ViewStyle>;
  size?: TagsProps['size'];
}

/**
 * Status pill (Active/Inactive/Blocked) for the logged in consumer.
 * Renders nothing for any other status.
 */
const ConsumerStatusTag: React.FC<IConsumerStatusTagProps> = ({
  style,
  size = 'S',
}) => {
  const consumerStatus = useSelector(getUserConsumerStatus);

  const tag = STATUS_TAGS[consumerStatus];

  if (!tag) {
    return null;
  }

  return (
    <Tags
      type={tag.type}
      IconName={tag.iconName}
      label={tag.label}
      size={size}
      style={style}
    />
  );
};

export default React.memo(ConsumerStatusTag);
