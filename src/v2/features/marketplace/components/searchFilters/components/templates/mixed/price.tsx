import React from 'react';
import View from 'src/v2/components/atoms/view';
import AmountSlider from 'src/v2/components/molecules/amountSlider';
import {RadioGroup} from 'src/v2/components/organisms/radioGroup';
import {PRICE_OPTIONS} from 'src/v2/features/marketplace/components/searchFilters/components/templates/util';
import InputField, {InputFieldRef} from 'src/v2/components/atoms/inputField';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {AmountFilter} from 'src/v2/components/molecules/amountSlider/types';
import useAmountSliderController from 'src/v2/components/molecules/amountSlider/useController';
import {SortOrder} from 'src/v2/features/marketplace/api/marketplace.types';

export type PriceFilter = {
  option: SortOrder;
  filter: AmountFilter;
};

const Price = (props: {
  handleOnChange: (filter: PriceFilter) => void;
  value?: PriceFilter;
  initialValue?: PriceFilter;
}) => {
  const {handleOnChange, value, initialValue} = props;

  const minInputRef = React.useRef<InputFieldRef>(null);
  const maxInputRef = React.useRef<InputFieldRef>(null);
  const onAmountChanged = React.useCallback(
    (newFilter: AmountFilter) => {
      const current = value?.filter ?? initialValue?.filter;
      // Propagate even when there is no existing value so the first slide
      // marks a selection and enables the Apply button.
      if (
        current?.min !== newFilter?.min ||
        current?.max !== newFilter?.max
      ) {
        handleOnChange({
          option: value?.option ?? initialValue?.option ?? 'ASC',
          filter: newFilter,
        });
      }
    },
    [value, initialValue, handleOnChange]
  );

  const {amountSliderRef, onSliderLayout, priceRange} =
    useAmountSliderController({
      prevAmountFilter: initialValue?.filter,
    });

  // Restore the previously applied range when the modal is (re)opened so the
  // high price keeps the user's last change instead of resetting to max.
  React.useEffect(() => {
    if (initialValue?.filter) {
      amountSliderRef.current?.updateFilter(initialValue.filter);
    }
  }, [initialValue?.filter?.min, initialValue?.filter?.max, amountSliderRef]);

  const handleAmountChange = React.useCallback(
    (val: string, side: 'min' | 'max') => {
      const parsed = parseInt(val, 10);
      const numeric = Number.isNaN(parsed) ? priceRange.min : parsed;

      const current =
        amountSliderRef.current?.getCurrentFilter() ??
        value?.filter ??
        initialValue?.filter ?? {min: priceRange.min, max: priceRange.max};

      const rawMin = side === 'min' ? numeric : current.min;
      const rawMax = side === 'max' ? numeric : current.max;

      const nextFilter: AmountFilter = {
        min: Math.max(priceRange.min, Math.min(rawMin, priceRange.max)),
        max: Math.max(priceRange.min, Math.min(rawMax, priceRange.max)),
      };

      amountSliderRef.current?.updateFilter(nextFilter);
      handleOnChange({
        option: value?.option ?? initialValue?.option ?? 'ASC',
        filter: nextFilter,
      });
    },
    [amountSliderRef, value, initialValue, priceRange, handleOnChange]
  );

  // Single source of truth for the inputs: the current effective filter.
  const effectiveFilter = value?.filter ?? initialValue?.filter;
  const minValue = React.useMemo(
    () => effectiveFilter?.min ?? priceRange.min,
    [effectiveFilter?.min, priceRange.min]
  );
  const maxValue = React.useMemo(
    () => effectiveFilter?.max ?? priceRange.max,
    [effectiveFilter?.max, priceRange.max]
  );


  return (
    <View>
      <RadioGroup
        options={PRICE_OPTIONS}
        value={value?.option ?? initialValue?.option}
        onValueChange={(val: string) =>
          handleOnChange({
            option: val as SortOrder,
            filter: value?.filter ?? initialValue?.filter,
          })
        }
        showSelectionBackground={true}
        withRadius
        withBorder
      />
      <PageSpace size={24} />
      <View style={{flexDirection: 'row', gap: 24}}>
        <InputField
          ref={minInputRef}
          keyboardType="numeric"
          placeholder={{key: 'neopStore.PriceSo.Label1'}}
          value={String(minValue)}
          onTextChange={(val) => handleAmountChange(val, 'min')}
          style={{flex: 1}}
          maxLength={5}
        />
        <InputField
          ref={maxInputRef}
          keyboardType="numeric"
          placeholder={{key: 'neopStore.PriceSo.Label2'}}
          value={String(maxValue)}
          onTextChange={(val) => handleAmountChange(val, 'max')}
          style={{flex: 1}}
          maxLength={5}
        />
      </View>
      <PageSpace size={24} />
      <AmountSlider
        ref={amountSliderRef}
        minAmount={priceRange?.min}
        maxAmount={priceRange?.max}
        initialFilter={initialValue?.filter}
        onAmountChanged={onAmountChanged}
        onSliderLayout={onSliderLayout}
        // showStartText={false}
        // showEndText={false}
      />
    </View>
  );
};

export default Price;
