import {useCallback, useMemo, useRef, useState} from 'react';

import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {RadioOption} from 'src/v2/components/organisms/radioGroup';

export type ControllerProps = {
  amounts: string[];
  onSelect: (val: string) => any;
};

export const useDropdownController = ({amounts, onSelect}: ControllerProps) => {
  const [value, setValue] = useState('');

  const modalRef = useRef<BottomSheetRef>(null);

  const options: RadioOption[] = useMemo(() => {
    if (Array.isArray(amounts)) {
      return amounts?.map((amount) => {
        return {
          amount: {amount: String(amount)},
          value: String(amount),
        };
      });
    }
    return [];
  }, [amounts]);

  const onSelectAmount = useCallback(() => {
    modalRef.current?.close();
    onSelect(value);
  }, [onSelect, value]);

  return {
    value,
    setValue,
    options,
    modalRef,
    onSelectAmount,
  };
};
