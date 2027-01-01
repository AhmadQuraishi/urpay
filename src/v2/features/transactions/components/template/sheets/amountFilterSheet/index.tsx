import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
  useMemo,
} from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import InputField, {InputFieldRef} from 'src/v2/components/atoms/inputField';
import style from './style';
import {AmountFilter} from 'src/v2/components/molecules/amountSlider/types';
import Button from 'src/v2/components/atoms/button';
import useAmountSliderController from 'src/v2/components/molecules/amountSlider/useController';
import AmountSlider from 'src/v2/components/molecules/amountSlider';
import Text from 'src/v2/components/atoms/text';
import { t } from 'i18next';

export interface IAmountFilterSheetRef {
  open: (initialFilter?: {min?: number; max?: number}) => void;
  close: () => void;
  updateFilter: (newFilter: Partial<AmountFilter>) => void;
  reset: () => void;
}

interface IAmountFilterSheetProps {
  onConfirm?: (filter: {min: number; max: number}) => void;
  onCancel?: () => void;
  onClose?: () => void;
  minAmount?: number;
  maxAmount?: number;
  initialFilter?: AmountFilter;
}

const AmountFilterSheet = forwardRef<
  IAmountFilterSheetRef,
  IAmountFilterSheetProps
>(
  (
    {
      onConfirm,
      onCancel,
      onClose,
      minAmount,
      maxAmount,
      initialFilter,
    },
    ref
  ) => {
    const viewStyle = useStyle(style);
    const bottomSheetRef = useRef<BottomSheetRef>(null);
    const minInputRef = useRef<InputFieldRef>(null);
    const maxInputRef = useRef<InputFieldRef>(null);

    const {amountSliderRef, onAmountChanged, onSliderLayout, priceRange} =
      useAmountSliderController({
        onAmountChanged: (newFilter: AmountFilter) => {
          if (newFilter.min !== filter.min || newFilter.max !== filter.max) {
            setFilter((prev) => ({
              ...prev,
              min: newFilter.min,
              max: newFilter.max,
            }));
            // Only update input values if not currently focused (to avoid interrupting typing)
            if (!isMinFocused) {
              setTempMinValue(newFilter.min.toString());
              minInputRef.current?.setValue(newFilter.min.toString());
            }
            if (!isMaxFocused) {
              setTempMaxValue(newFilter.max.toString());
              maxInputRef.current?.setValue(newFilter.max.toString());
            }
          }
        },
      });

    const effectiveMinAmount = minAmount ?? priceRange.min;
    const effectiveMaxAmount = maxAmount ?? priceRange.max;

    const [filter, setFilter] = useState<AmountFilter>({
      min: effectiveMinAmount,
      max: effectiveMaxAmount,
      startTransitionValue: 0,
      endTransitionValue: 0,
    });

    const [initialFilterState, setInitialFilterState] =
      useState<AmountFilter>(filter);

    // Temporary input values to allow typing intermediate values
    const [tempMinValue, setTempMinValue] = useState<string>(
      effectiveMinAmount.toString()
    );
    const [tempMaxValue, setTempMaxValue] = useState<string>(
      effectiveMaxAmount.toString()
    );
    const [isMinFocused, setIsMinFocused] = useState(false);
    const [isMaxFocused, setIsMaxFocused] = useState(false);

    useImperativeHandle(ref, () => ({
      open: (initialFilter?: {min?: number; max?: number}) => {
        // Use initial values if provided, otherwise use defaults
        const filterToUse = initialFilter
          ? {
              min: Math.max(
                initialFilter.min ?? effectiveMinAmount,
                effectiveMinAmount
              ),
              max: initialFilter.max ?? effectiveMaxAmount,
              startTransitionValue: 0,
              endTransitionValue: 0,
            }
          : {
              min: effectiveMinAmount,
              max: effectiveMaxAmount,
              startTransitionValue: 0,
              endTransitionValue: 0,
            };
        setFilter(filterToUse);
        setInitialFilterState(filterToUse);
        setTempMinValue(filterToUse.min.toString());
        setTempMaxValue(filterToUse.max.toString());
        minInputRef.current?.setValue(filterToUse.min.toString());
        maxInputRef.current?.setValue(filterToUse.max.toString());
        amountSliderRef.current?.updateFilter(filterToUse);
        bottomSheetRef.current?.open();
      },
      close: () => {
        bottomSheetRef.current?.close();
      },
      updateFilter: (newFilter: Partial<AmountFilter>) => {
        const updatedFilter: AmountFilter = {
          min: Math.max(newFilter.min ?? filter.min, effectiveMinAmount),
          max: Math.min(newFilter.max ?? filter.max, effectiveMaxAmount),
          startTransitionValue: 0,
          endTransitionValue: 0,
        };
        if (updatedFilter.min > updatedFilter.max) {
          updatedFilter.min = updatedFilter.max;
        }
        setFilter(updatedFilter);
        setTempMinValue(updatedFilter.min.toString());
        setTempMaxValue(updatedFilter.max.toString());
        minInputRef.current?.setValue(updatedFilter.min.toString());
        maxInputRef.current?.setValue(updatedFilter.max.toString());
        amountSliderRef.current?.updateFilter(updatedFilter);
      },
      reset: () => {
        const resetFilter = {
          min: effectiveMinAmount,
          max: effectiveMaxAmount,
          startTransitionValue: 0,
          endTransitionValue: 0,
        };
        setFilter(resetFilter);
        setInitialFilterState(resetFilter);
        setTempMinValue(resetFilter.min.toString());
        setTempMaxValue(resetFilter.max.toString());
        minInputRef.current?.setValue(resetFilter.min.toString());
        maxInputRef.current?.setValue(resetFilter.max.toString());
        amountSliderRef.current?.updateFilter(resetFilter);
      },
    }));

    const handleMinChange = useCallback(
      (value: string) => {
        // Allow empty string or just numbers while typing
        if (value === '' || /^\d*$/.test(value)) {
          setTempMinValue(value);

          // Only update filter if value is a valid number
          // Don't enforce max constraint while typing - that will be handled on blur
          const num = parseInt(value, 10);
          if (!isNaN(num) && value !== '') {
            const constrainedMin = Math.max(num, effectiveMinAmount);
            // Only update if it's different and valid (within max)
            // Allow values greater than max while typing (will be corrected on blur)
            if (
              constrainedMin !== filter.min &&
              constrainedMin >= effectiveMinAmount
            ) {
              const finalMin = Math.min(constrainedMin, filter.max);
              const updatedFilter = {...filter, min: finalMin};
              setFilter(updatedFilter);
              amountSliderRef.current?.updateFilter(updatedFilter);
            }
          }
        }
      },
      [filter, effectiveMinAmount]
    );

    const handleMinBlur = useCallback(() => {
      setIsMinFocused(false);
      const num = parseInt(
        tempMinValue || effectiveMinAmount.toString(),
        10
      );
      if (isNaN(num)) {
        // Reset to current filter value if invalid
        setTempMinValue(filter.min.toString());
        return;
      }

      const constrainedMin = Math.max(num, effectiveMinAmount);
      const finalMin = Math.min(constrainedMin, filter.max);

      setTempMinValue(finalMin.toString());
      if (finalMin !== filter.min) {
        const updatedFilter = {...filter, min: finalMin};
        setFilter(updatedFilter);
        amountSliderRef.current?.updateFilter(updatedFilter);
      }
    }, [tempMinValue, filter, effectiveMinAmount]);

    const handleMinFocus = useCallback(() => {
      setIsMinFocused(true);
    }, []);

    const handleMaxChange = useCallback(
      (value: string) => {
        // Allow empty string or just numbers while typing
        if (value === '' || /^\d*$/.test(value)) {
          setTempMaxValue(value);

          // Only update filter if value is a valid number and within effectiveMaxAmount
          // Don't enforce min constraint while typing - that will be handled on blur
          const num = parseInt(value, 10);
          if (!isNaN(num) && value !== '') {
            const constrainedMax = Math.min(num, effectiveMaxAmount);
            // Only update if it's different, valid (within effectiveMaxAmount), and >= min
            // This allows typing intermediate values that are >= min
            // Values < min will be corrected on blur
            if (
              constrainedMax !== filter.max &&
              constrainedMax >= filter.min &&
              constrainedMax >= 0
            ) {
              const updatedFilter = {...filter, max: constrainedMax};
              setFilter(updatedFilter);
              amountSliderRef.current?.updateFilter(updatedFilter);
            }
          }
        }
      },
      [filter, effectiveMaxAmount]
    );

    const handleMaxBlur = useCallback(() => {
      setIsMaxFocused(false);
      const num = parseInt(
        tempMaxValue || effectiveMaxAmount.toString(),
        10
      );
      if (isNaN(num)) {
        // Reset to current filter value if invalid
        setTempMaxValue(filter.max.toString());
        return;
      }

      const constrainedMax = Math.min(num, effectiveMaxAmount);
      const finalMax = Math.max(constrainedMax, filter.min);

      setTempMaxValue(finalMax.toString());
      if (finalMax !== filter.max) {
        const updatedFilter = {...filter, max: finalMax};
        setFilter(updatedFilter);
        amountSliderRef.current?.updateFilter(updatedFilter);
      }
    }, [tempMaxValue, filter, effectiveMaxAmount]);

    const handleMaxFocus = useCallback(() => {
      setIsMaxFocused(true);
    }, []);

    const handleConfirm = useCallback(() => {
      const filterToSend = {
        min: filter.min,
        max: filter.max,
      };
      onConfirm?.(filterToSend);
      bottomSheetRef.current?.close();
    }, [filter, onConfirm]);

    const handleCancel = useCallback(() => {
      setFilter(initialFilterState);
      setTempMinValue(initialFilterState.min.toString());
      setTempMaxValue(initialFilterState.max.toString());
      minInputRef.current?.setValue(initialFilterState.min.toString());
      maxInputRef.current?.setValue(initialFilterState.max.toString());
      amountSliderRef.current?.updateFilter(initialFilterState);
      bottomSheetRef.current?.close();
      onCancel?.();
    }, [initialFilterState, onCancel]);

    // Update temp values when filter changes from slider (but not when user is typing)
    React.useEffect(() => {
      if (!isMinFocused) {
        setTempMinValue(filter.min.toString());
      }
      if (!isMaxFocused) {
        setTempMaxValue(filter.max.toString());
      }
    }, [filter.min, filter.max, isMinFocused, isMaxFocused]);

    const isApplyDisabled = useMemo(() => {
      return (
        filter.min === effectiveMinAmount &&
        filter.max === effectiveMaxAmount
      );
    }, [filter.min, filter.max, effectiveMinAmount, effectiveMaxAmount]);

    const footer = useMemo(() => {
      return (
        <View style={viewStyle.inputsRow}>
          <Button
            style={viewStyle.button}
            label={{key: 'Close.Button'}}
            appearance="button_medium"
            type="secondary_default"
            onPress={handleCancel}
          />
          <Button
            style={viewStyle.button}
            label={{key: 'Apply.Button'}}
            appearance="button_medium"
            type="primary_default"
            onPress={handleConfirm}
            disabled={isApplyDisabled}
          />
        </View>
      );
    }, [handleCancel, handleConfirm, isApplyDisabled, viewStyle]);

    return (
      <BottomSheet
        ref={bottomSheetRef}
        footerComponent={footer}
        withDragHandle
        sheetSize="L">
        <View style={viewStyle.container}>
          <View>
            <Text
              label={{key: 'neopTransactions.Filter.Title'}}
              textSize="XXL"
              color={viewStyle.content_heading}
            />
            <Text
              label={{key:"neopTransactions.Filter.Description"}}
              textSize="M"
              color={viewStyle.content_paragraph}
            />
          </View>
          <View style={viewStyle.inputsRow}>
            <InputField
              ref={minInputRef}
              value={isMinFocused ? tempMinValue : filter.min.toString()}
              placeholder={t('digitalMarketplace.min')}
              keyboardType="numeric"
              onTextChange={handleMinChange}
              onFocus={handleMinFocus}
              onBlur={handleMinBlur}
              style={viewStyle.inputWrapper}
            />
            <InputField
              ref={maxInputRef}
              value={isMaxFocused ? tempMaxValue : filter.max.toString()}
              placeholder={t('digitalMarketplace.max')}
              keyboardType="numeric"
              onTextChange={handleMaxChange}
              onFocus={handleMaxFocus}
              onBlur={handleMaxBlur}
              style={viewStyle.inputWrapper}
            />
          </View>
          <View style={{marginTop: 24, marginHorizontal: 16}}>
            <AmountSlider
              ref={amountSliderRef}
              minAmount={priceRange.min}
              maxAmount={priceRange.max}
              initialFilter={filter}
              onAmountChanged={onAmountChanged}
              onSliderLayout={onSliderLayout}
            />
          </View>
        </View>
      </BottomSheet>
    );
  }
);

export default React.memo(AmountFilterSheet);
