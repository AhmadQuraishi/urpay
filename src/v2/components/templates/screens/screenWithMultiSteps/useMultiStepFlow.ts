import {useContext} from 'react';
import {MultiStepFlowContextType} from './types';

// Hook to use multi-step flow context
export const useMultiStepFlow = <
  T = Record<string, string>,
  S = Record<string, any>,
>(
  context: React.Context<MultiStepFlowContextType<T, S> | null>
) => {
  const contextValue = useContext(context);
  return contextValue;
};
