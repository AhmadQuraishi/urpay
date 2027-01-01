import React, { useCallback, useState } from 'react';
import { Util } from 'src/util';
import ManualAddressScreen from './screens/manualAddress';
import VerifiedAddressScreen from './screens/verifiedAddress';

export interface INationalAddressScreenProps {
  close?: () => void;
  onSubmit?: (values: any) => void;
}

const NationalAddressScreen: React.FC<INationalAddressScreenProps> = (
  props
) => {
  const isEligible = Util.Functions.isEligibleForSPL();
  const [isAddressNotFound, setIsAddressNotFound] = useState(false);

  const onAddressNotFound = useCallback(() => {
    setIsAddressNotFound(true);
  }, []);

  if (isEligible && !isAddressNotFound) {
    return (
      <VerifiedAddressScreen {...props} onAddressNotFound={onAddressNotFound} />
    );
  }

  return <ManualAddressScreen {...props} />;
};

export default React.memo(NationalAddressScreen);
