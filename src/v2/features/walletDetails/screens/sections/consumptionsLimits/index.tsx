import React from 'react';
import {useStyle} from 'src/Theme/useStyle';

import View from 'src/v2/components/atoms/view';
import Card from 'src/v2/components/atoms/card';
import Divider from 'src/v2/components/atoms/divider';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';

import styles from './styles';
import useController from './controller';
import LimitBlock from './limitBlock';

interface ILimitsSectionProps {
  type?: 'INCOMING' | 'OUTGOING';
}

// Shared "Used of balance" caption key for both dimensions.
const USED_LABEL_KEY = 'neopUrDash.Salaries.Hint2';

const ConsumptionsLimits: React.FC<ILimitsSectionProps> = ({type = 'OUTGOING'}) => {
  const viewStyle = useStyle(styles);
  const {hasData, derived} = useController(type);

  if (!hasData || !derived) {
    return null;
  }

  return (
    <Card style={viewStyle.card}>
      <SectionHeader
        header={{label: {key: 'neopWalletVas.Limits.Section'}}}
      />
      <View style={viewStyle.blocks}>
        <LimitBlock
          labelKey="neopUrDash.Salaries.Hint1"
          usedLabelKey={USED_LABEL_KEY}
          limit={derived.daily}
        />
        <Divider type="cell_divider" />
        <LimitBlock
          labelKey="neopUrDash.Salaries.Hint3"
          usedLabelKey={USED_LABEL_KEY}
          limit={derived.monthly}
        />
      </View>
    </Card>
  );
};

export default React.memo(ConsumptionsLimits);
