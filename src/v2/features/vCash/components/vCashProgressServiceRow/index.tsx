import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import Icon from 'src/v2/components/atoms/media/icon';
import ProgressBar from 'src/v2/components/atoms/progressBar';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import styles from './styles';

export interface VCashProgressServiceRowProps {
  iconName: string;
  labelKey: string;
  percentage?: number;
  before?: string;
  after?: string;
  showDivider?: boolean;
}

const VCashProgressServiceRow = ({
  iconName,
  labelKey,
  percentage,
  before,
  after,
  showDivider = false,
}: VCashProgressServiceRowProps) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  return (
    <View>
      {showDivider && <View style={viewStyle.divider} />}
      <View style={viewStyle.row}>
        <Icon
          name={iconName}
          width={18}
          height={18}
          fill={AppStylesV2.content_paragraph}
        />
        <Text
          label={{ key: labelKey }}
          textSize="XS"
          weight="medium"
          style={viewStyle.serviceLabel}
        />
        {percentage !== undefined && (
          <ProgressBar
            percentage={percentage}
            height={6}
            fillColor={AppStylesV2.border_action}
            trackColor={AppStylesV2.border_default}
            style={viewStyle.progress}
          />
        )}
        {before !== undefined && after !== undefined && (
          <View style={viewStyle.counts}>
            <Text
              label={before}
              textSize="XS"
              weight="medium"
              color={AppStylesV2.content_paragraph}
              style={viewStyle.count}
            />
            <Icon
              name={'ArrowRightV3'}
              width={12}
              height={12}
              fill={AppStylesV2.content_paragraph}
              style={viewStyle.arrow}
            />
            <Text
              label={after}
              textSize="XS"
              weight="medium"
              style={viewStyle.count}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default React.memo(VCashProgressServiceRow);
