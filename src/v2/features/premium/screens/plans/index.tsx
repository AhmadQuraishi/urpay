import React from 'react';

import {useTheme} from 'src/Theme/useTheme';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {PremiumStackParamList} from 'src/v2/features/premium/routes/types';
import {PremiumPeriodType} from 'src/v2/features/premium/api/premium.types';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import PlanItem from './planItem';
import {usePremiumPlanController} from 'src/v2/features/premium/screens/plans/useController';

type Props = NativeStackScreenProps<PremiumStackParamList, 'PremiumPlans'>;

const PremiumPlans: React.FC<Props> = () => {
  const {AppStylesV2} = useTheme();
  const {periods, loading, activePlanCode} = usePremiumPlanController();

  const renderPeriod = (period: PremiumPeriodType) => {
    return (
      <PlanItem
        plan={period}
        loading={loading}
        activePlanCode={activePlanCode}
      />
    );
  };

  return (
    <ScreenWithScroll
      isRefresh={false}
      headerProps={{
        headerLabel: {key: 'neoC&P.PremPlan.Title1'},
        subTitleLabel: {key: 'neoC&P.PremPlan.Des1'},
        closeIndicator: 'BOTH',
      }}>
      <View style={{gap: AppStylesV2.page_padding}}>
        {periods.map(renderPeriod)}
      </View>
    </ScreenWithScroll>
  );
};

export default PremiumPlans;
