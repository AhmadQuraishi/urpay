import {useContext} from 'react';
import {InternationalTransferContext} from './index';
import {IInternationalTransferContext} from '../types';

/**
 * Hook to access the International Transfer context
 * @returns The international transfer context with states and methods
 */
export const useInternationalTransferContext =
  (): IInternationalTransferContext => {
    const context = useContext(InternationalTransferContext);
    return context as IInternationalTransferContext;
  };
