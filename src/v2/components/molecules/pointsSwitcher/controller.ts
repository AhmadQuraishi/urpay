import { useCallback, useEffect, useMemo, useState } from "react";
import { Util } from "src/util";
import { InputMode } from "./types";

const useController = (
  initialPoints: string,
  conversionRate: number,
  onPointsChange?: (points: string) => void,
  onAmountChange?: (amount: string) => void,
  onInputModeChange?: (mode: InputMode) => void
) => {
  const [inputMode, setInputMode] = useState<InputMode>('POINTS');
  

  const [points, setPoints] = useState<string>(initialPoints);
  const [amount, setAmount] = useState<string>('0');

  useEffect(() => {
    if (initialPoints !== '') {
      const calculatedAmount = String(parseFloat(initialPoints) / conversionRate);
      setPoints(initialPoints);
      setAmount(calculatedAmount);
      
      // Notify parent components when initial values change
      onPointsChange?.(initialPoints);
      onAmountChange?.(calculatedAmount);
    }
  }, [initialPoints, conversionRate, onPointsChange, onAmountChange]);

  // Handle input change based on current mode
  const onInputChange = useCallback(
    (value: string | number) => {
      const stringValue = String(value);
      let finalVal = Util.Functions.ConvertArabicNumberToEnglish(stringValue);

      if (inputMode === 'POINTS') {
        // For points, no decimal validation needed
        if (isNaN(Number(finalVal))) {
          return;
        }
        finalVal = finalVal.replace(/^0+/, '');
        
        const pointsValue = parseFloat(finalVal) || 0;
        setPoints(finalVal);
        
        const convertedAmount = String(pointsValue / conversionRate);
        setAmount(convertedAmount);
        
        // Notify parent components
        onPointsChange?.(finalVal);
        onAmountChange?.(convertedAmount);
      } else {
        // For amount, validate decimal places
        if (isNaN(Number(finalVal)) || !Util.Functions.ValidateAmount(finalVal, 10, 2)) {
          console.log('isNaN(Number(finalVal)) || !Util.Functions.ValidateAmount(finalVal, 10, 2)');
          return;
        }
        
        const amountValue = parseFloat(finalVal) || 0;
        const convertedPoints = amountValue * conversionRate;
        
        setAmount(finalVal);
        setPoints(String(convertedPoints));
        
        // Notify parent components
        onAmountChange?.(finalVal);
        onPointsChange?.(String(convertedPoints));
      }
    },
    [inputMode, conversionRate, onPointsChange, onAmountChange]
  );

  // Toggle between POINTS and AMOUNT modes
  const toggleInputMode = useCallback(() => {
    setInputMode((prev) => {
      const newMode = prev === 'POINTS' ? 'AMOUNT' : 'POINTS';
      onInputModeChange?.(newMode);
      return newMode;
    });
  }, [onInputModeChange]);

  // Get current input value based on mode
  const currentInputValue = useMemo(() => {
    return inputMode === 'POINTS' ? points : amount;
  }, [inputMode, points, amount]);

  // Get converted value to display
  const convertedValue = useMemo(() => {
    return inputMode === 'POINTS' ? amount : points;
  }, [inputMode, points, amount]);

  // Get currency labels based on mode
  const inputCurrency = useMemo(() => {
    return inputMode === 'POINTS' ? 'POINTS' : 'SAR';
  }, [inputMode]);

  const convertedCurrency = useMemo(() => {
    return inputMode === 'POINTS' ? 'SAR' : 'POINTS';
  }, [inputMode]);

  return {
    inputMode,
    points,
    amount,
    currentInputValue,
    convertedValue,
    inputCurrency,
    convertedCurrency,
    onInputChange,
    toggleInputMode,
  };
};

export default useController;
