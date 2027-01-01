import { useMemo } from 'react';
import VCashUtils from '../../utils';

const useController = () => {
  const rules = useMemo(() => VCashUtils.GetRules(), []);

  return { rules };
};

export default useController;
