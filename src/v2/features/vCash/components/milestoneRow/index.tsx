import React, { useCallback } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Icon from 'src/v2/components/atoms/media/icon';
import View from 'src/v2/components/atoms/view';
import type { MilestonePreview } from '../../types';
import styles from './styles';

interface MilestoneRowProps {
  milestones: readonly MilestonePreview[];
}

const MilestoneRow = ({ milestones }: MilestoneRowProps) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const renderMilestone = useCallback(
    (milestone: MilestonePreview) => (
      <View key={milestone.id ?? milestone.amount} style={viewStyle.milestone}>
        <View style={[viewStyle.state, viewStyle[milestone.state]]}>
          <Icon
            name={milestone.state === 'upcoming' ? 'LockClosed' : 'Check'}
            width={14}
            height={14}
            fill={
              milestone.state === 'current'
                ? AppStylesV2.content_inverted
                : milestone.state === 'upcoming'
                ? AppStylesV2.content_paragraph
                : AppStylesV2.content_action
            }
          />
        </View>
        <AmountLabel
          amount={milestone.amount}
          amountSize="M"
          currencySize="M"
          showDecimal={false}
          textColor={
            milestone.state === 'current'
              ? AppStylesV2.content_action
              : milestone.state === 'upcoming'
              ? AppStylesV2.content_paragraph
              : AppStylesV2.content_heading
          }
        />
      </View>
    ),
    [AppStylesV2, viewStyle]
  );

  return <View style={viewStyle.row}>{milestones.map(renderMilestone)}</View>;
};

export default React.memo(MilestoneRow);
