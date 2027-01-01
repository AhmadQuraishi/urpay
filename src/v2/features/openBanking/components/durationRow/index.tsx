import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Icon from 'src/v2/components/atoms/media/icon';
import Tags from 'src/v2/components/atoms/tags';
import {useController} from './controller';
import styles from './styles';

export interface IDurationRowProps {
  daysUntilExpiry: number;
  expiryDate?: string;
  isHistory?: boolean;
  // When set, renders the consent's final status as a tag (history view).
  status?: string;
  // Date shown for history statuses other than Expired (revoked/cancelled).
  lastUpdate?: string;
  // Raw status update date, used to detect updates within the last hour.
  statusUpdateDate?: string;
}

const DurationRow: React.FC<IDurationRowProps> = ({
  daysUntilExpiry,
  expiryDate,
  isHistory = false,
  status,
  lastUpdate,
  statusUpdateDate,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const {dateLabelKey, displayDate, diffMinutes, showStatusTag} =
    useController({
      expiryDate,
      isHistory,
      status,
      lastUpdate,
      statusUpdateDate,
    });

  return (
    <View style={viewStyle.durationRow}>
      <View style={viewStyle.durationIconCircle}>
        <Icon
          name="Calender"
          width={20}
          height={20}
          fill={AppStylesV2.button_action}
        />
      </View>
      <View style={viewStyle.durationTextContainer}>
        <Title
          textSize="S"
          weight="bold"
          label={{
            key: 'neopWallet&Vas.OpenBMain.Label2',
            interpolationMap: {value: daysUntilExpiry},
          }}
        />
        <SubTitle
          textSize="XS"
          label={{
            key: dateLabelKey,
            interpolationMap: {date: displayDate, duration: diffMinutes},
          }}
        />
      </View>
      {showStatusTag && (
        <Tags type={'CANCELED'} label={{key: status}} size="XS" />
      )}
    </View>
  );
};

export default React.memo(DurationRow);
