import React, { useCallback, useMemo } from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { useStyle } from 'src/Theme/useStyle';
import PlanItem from './planItem';
import useController, { type TravelINSPlan } from './useController';
import styles from './styles';

const TravelINSPlans = () => {
  const {
    expandedPlanIndex,
    footerProps,
    onSelectPlan,
    onToggleBenefits,
    plans,
    selectedPlanIndex,
  } = useController();
  const viewStyle = useStyle(styles);

  const renderPlan = useCallback(
    (plan: TravelINSPlan, index: number) => (
      <PlanItem
        key={index}
        plan={plan}
        index={index}
        expanded={expandedPlanIndex === index}
        selected={selectedPlanIndex === index}
        onSelect={() => onSelectPlan(index)}
        onToggleBenefits={() => onToggleBenefits(index)}
      />
    ),
    [
      expandedPlanIndex,
      onSelectPlan,
      onToggleBenefits,
      plans,
      selectedPlanIndex,
    ]
  );

  return (
    <ScreenWithScroll
      isRefresh={false}
      style={viewStyle.content}
      headerProps={{
        headerLabel: { key: 'neopC&P.PlanSilver.Title' },
        stepsProps: {
          currentStep: 4,
          steps: 4,
        },
        closeIndicator: 'BOTH',
      }}
      footerProps={footerProps}
    >
      {plans.map(renderPlan)}
    </ScreenWithScroll>
  );
};

export default React.memo(TravelINSPlans);
