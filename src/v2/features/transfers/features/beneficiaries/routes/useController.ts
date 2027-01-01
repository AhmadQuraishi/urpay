import {useCallback, useRef, useState, useMemo} from 'react';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps/useMultiStepFlow';
 import {BeneficiaryScreens, IBeneficiaryState} from '../types';
import BeneficiaryContextFlow from '../context';

export interface BeneficiariesDashboardRef {
  open: () => void;
  close: () => void;
  goToStep: (step: number) => void;
}

interface IBeneficiariesDashboardProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  initialScreen?: BeneficiaryScreens;
  states?: IBeneficiaryState;
}

export const useBeneficiariesDashboardController = ({
  initialScreen,
  states,
  onSuccess,
  onCancel,
}: IBeneficiariesDashboardProps) => {
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const modalRef = useRef<any>(null);

const [flowState, setFlowState] = useState<IBeneficiaryState>(() => ({
    refreshVersion: 0,
    refresh: () => {},
    ...states,
    onSuccess,
    onCancel,
  }));

  const goToStep = useCallback(
    (step: number) => {
      const screenNames = Object.values(BeneficiaryScreens);
      if (step >= 0 && step < screenNames.length) {
        multiStepFlow?.goToScreen(screenNames[step] as any);
      }
    },
    [multiStepFlow]
  );

   const contextValue: IBeneficiaryState = useMemo(
    () => ({
      ...flowState,
       setState: setFlowState,
    }),
    [flowState]
  );

  return {
    contextValue,
    initialScreen,
    goToStep,
    modalRef,
  };
};
