import {useRef, useState, useCallback} from 'react';

export interface ISoftKeyboardController {
  value: React.MutableRefObject<string>;
  displayValue: string;
  setDisplayValue: React.Dispatch<React.SetStateAction<string>>;
  handleKeyPress: (element: string) => void;
}

interface IControllerProps {
  onTextChange?: (value: string) => void;
  initialValue?: string;
  withDot?: boolean;
  maxLength?: number;
  disabled?: boolean;
}

function useController({
  onTextChange,
  initialValue = '',
  withDot = true,
  maxLength = 10,
  disabled = false,
}: IControllerProps): ISoftKeyboardController {
  const value = useRef<string>(initialValue);
  const [displayValue, setDisplayValue] = useState(initialValue);

  const handleKeyPress = useCallback(
    (element: string) => {
      if (disabled) return;

      const currentLength = value.current.length;
      const isValueIncludeDot = value.current?.includes('.');

      // Prevent multiple dots or dot at the start
      if (element === '.' && (isValueIncludeDot || currentLength === 0)) {
        return;
      }

      const isAdd = element !== 'del';
      const newValue = isAdd
        ? value.current + element
        : value.current.slice(0, Math.max(currentLength - 1, 0));

      const [decimalValue, fractionsValue] = newValue.split('.');

      // Validate max length
      if (
        decimalValue.length > maxLength ||
        (fractionsValue?.length > 2 && withDot)
      ) {
        return;
      }

      value.current = newValue;
      setDisplayValue(newValue);
      onTextChange?.(newValue);
    },
    [disabled, maxLength, withDot, onTextChange]
  );

  return {
    value,
    displayValue,
    setDisplayValue,
    handleKeyPress,
  };
}

export default useController;
