import {useRef, useCallback} from 'react';
import {ISoftKeyboardRef} from '../../molecules/softKeyboard';

export interface IEnterAmountKeyboardController {
  softKeyboardRef: React.RefObject<ISoftKeyboardRef>;
  handleSuggestedAmountSelect: (value: string | number) => void;
  handleValueChange: (value: string) => void;
  clear: () => void;
  setValue: (value: string) => void;
  getValue: () => string;
}

interface IControllerProps {
  onTextChange?: (value: string) => void;
  initialValue?: string;
}

function useController({
  onTextChange,
  initialValue = '',
}: IControllerProps): IEnterAmountKeyboardController {
  const softKeyboardRef = useRef<ISoftKeyboardRef>(null);

  const handleSuggestedAmountSelect = useCallback(
    (value: string | number) => {
      const stringValue = value.toString();
      softKeyboardRef.current?.setValue(stringValue);
      onTextChange?.(stringValue);
    },
    [onTextChange]
  );

  const handleValueChange = useCallback(
    (value: string) => {
      onTextChange?.(value);
    },
    [onTextChange]
  );

  const clear = useCallback(() => {
    softKeyboardRef.current?.clear();
  }, []);

  const setValue = useCallback((value: string) => {
    softKeyboardRef.current?.setValue(value);
  }, []);

  const getValue = useCallback(() => {
    return softKeyboardRef.current?.getValue() || '';
  }, []);

  return {
    softKeyboardRef,
    handleSuggestedAmountSelect,
    handleValueChange,
    clear,
    setValue,
    getValue,
  };
}

export default useController;
