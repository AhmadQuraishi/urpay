import { useCallback, useEffect, useState } from "react";
import { useStyle } from "src/Theme/useStyle";
import { Util } from "urpay/utils/index";

const useController = (initialValue?: string,onChangeText?: (value: string) => void,maxValue: number = 99999999, isDecimal: boolean = false) => {

    const RIYAL_SYMBOL = '\u{FDFC}';
    const [value, setValue] = useState(initialValue || '');
    const [displayValue, setDisplayValue] = useState(initialValue || '');

    // Format number with commas
    const formatNumber = useCallback((num: string): string => {
        if (!num || num === '0' || num === '.') return num;
        if (isDecimal) {
            // Handle numbers that start with decimal point (e.g., ".5")
            if (num.startsWith('.')) {
                return num; // Return as-is while user is typing
            }
            const number = parseFloat(num);
            if (isNaN(number)) return num;
            // Split by decimal point to format integer part with commas
            const parts = num.split('.');
            const integerPart = parts[0];
            const decimalPart = parts[1] || '';
            const formattedInteger = parseInt(integerPart, 10).toLocaleString();
            return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
        } else {
            const number = parseInt(num, 10);
            if (isNaN(number)) return num;
            return number.toLocaleString();
        }
    }, [isDecimal]);

    // Update state when initialValue changes
    useEffect(() => {
        if (initialValue !== undefined) {
            setValue(initialValue);
            setDisplayValue(formatNumber(initialValue));
        }
    }, [initialValue, formatNumber]);

    // Remove formatting (commas) from display value
    const removeFormatting = useCallback((formattedValue: string): string => {
        return formattedValue.replace(/,/g, '');
    }, []);

    // Currency input validator
    const validateCurrencyInput = useCallback((inputText: string): string => {
        // Convert Arabic numbers to English first
        const convertedText = Util.Functions.ConvertArabicNumberToEnglish(inputText);

        let cleanedText: string;
        
        if (isDecimal) {
            // Allow decimal point and digits
            // Remove any characters that aren't digits or decimal point
            cleanedText = convertedText.replace(/[^0-9.]/g, '');
            
            // Ensure only one decimal point
            const parts = cleanedText.split('.');
            if (parts.length > 2) {
                // If more than one decimal point, keep only the first one
                cleanedText = parts[0] + '.' + parts.slice(1).join('');
            }
            
            // Re-split after handling multiple decimal points, then limit decimal part to 2 digits
            const finalParts = cleanedText.split('.');
            if (finalParts.length === 2) {
                const integerPart = finalParts[0];
                const decimalPart = finalParts[1];
                // Limit decimal part to 2 digits
                const limitedDecimalPart = decimalPart.substring(0, 2);
                cleanedText = integerPart + '.' + limitedDecimalPart;
            }
            
            // Handle leading zeros for decimal numbers
            // Allow "0.5" but prevent "00.5" or "000"
            if (cleanedText.length > 1 && cleanedText[0] === '0' && cleanedText[1] !== '.') {
                cleanedText = cleanedText.replace(/^0+/, '') || '0';
            }
            
            // Convert to number for validation
            const numericValue = parseFloat(cleanedText);
            
            // Check if value exceeds maximum
            if (!isNaN(numericValue) && numericValue > maxValue) {
                // If exceeds max, return the max value as string
                return maxValue.toString();
            }
        } else {
            // Remove any non-numeric characters and commas (no decimal point handling)
            cleanedText = convertedText.replace(/[^0-9]/g, '');

            // Remove leading zeros (e.g., "0300" becomes "300")
            if (cleanedText.length > 1) {
                cleanedText = cleanedText.replace(/^0+/, '') || '0';
            }

            // Convert to number for validation
            const numericValue = parseInt(cleanedText, 10);

            // Check if value exceeds maximum
            if (!isNaN(numericValue) && numericValue > maxValue) {
                // If exceeds max, return the max value as string
                return maxValue.toString();
            }
        }

        return cleanedText;
    }, [maxValue, isDecimal]);

    const onInputChange = useCallback((text: string) => {
        // Remove formatting from input to get raw number
        const rawValue = removeFormatting(text);

        // Validate the raw value
        const validatedText = validateCurrencyInput(rawValue);

        // Update both raw value and formatted display value
        setValue(validatedText);
        setDisplayValue(formatNumber(validatedText));
        onChangeText?.(validatedText);
    }, [removeFormatting, validateCurrencyInput, formatNumber, onChangeText]);
    return {
        onInputChange,
        value,
        displayValue,
        RIYAL_SYMBOL
    }
}

export default useController;