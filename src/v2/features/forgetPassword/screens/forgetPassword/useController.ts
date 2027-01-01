import {useCallback, useRef} from 'react';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps/useMultiStepFlow';
import {ForgetPasswordContext} from '../../context';
import {ForgetPasswordScreens, IForgetPasswordState} from '../../types';

export interface ForgetPasswordRef {
  open: () => void;
  close: () => void;
  goToStep: (step: number) => void;
}

interface IForgetPasswordProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  titleSetter?: (title: string) => void;
  initialScreen?: ForgetPasswordScreens;
  states?: IForgetPasswordState;
}

export const useForgetPasswordController = ({
  initialScreen,
}: IForgetPasswordProps) => {
  const multiStepFlow = useMultiStepFlow(ForgetPasswordContext);
  const modalRef = useRef<any>(null);

  const goToStep = useCallback(
    (step: number) => {
      const screenNames = Object.values(ForgetPasswordScreens);
      if (step >= 0 && step < screenNames.length) {
        multiStepFlow?.goToScreen(screenNames[step] as any);
      }
    },
    [multiStepFlow]
  );

  return {
    contextValue: {},
    initialScreen,
    goToStep,
    modalRef,
  };
};
