import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {BottomSheet, BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Title from 'src/v2/components/atoms/title';
import Button from 'src/v2/components/atoms/button';
import InputField from 'src/v2/components/atoms/inputField';
import {RadioGroup} from 'src/v2/components/organisms/radioGroup';
import AmountSlider from 'src/v2/components/molecules/amountSlider';
import {AmountFilter, AmountSliderRef} from 'src/v2/components/molecules/amountSlider/types';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

export type PriceSortOrder = 'ASC' | 'DESC';

export interface IPriceFilter {
  sort: PriceSortOrder;
  min: number;
  max: number;
}

const SORT_OPTIONS = [
  {value: 'ASC', label: {key: 'neopGlobalGifts.Price.Option1'}},
  {value: 'DESC', label: {key: 'neopGlobalGifts.Price.Option2'}},
];

interface IPriceFilterSheetProps {
  minAmount?: number;
  maxAmount?: number;
  initialValue?: IPriceFilter;
  onApply: (filter: IPriceFilter) => void;
  onClose?: () => void;
}

const PriceFilterSheet = forwardRef<BottomSheetRef, IPriceFilterSheetProps>(
  ({minAmount = 0, maxAmount = 20000, initialValue, onApply, onClose}, ref) => {
    const viewStyle = useStyle(styles);
    const sheetRef = useRef<BottomSheetRef>(null);
    const amountSliderRef = useRef<AmountSliderRef>(null);

    const [sort, setSort] = useState<PriceSortOrder>(initialValue?.sort ?? 'ASC');
    const [range, setRange] = useState<AmountFilter>({
      min: initialValue?.min ?? minAmount,
      max: initialValue?.max ?? maxAmount,
    });

    // Discards any unapplied edits so re-opening starts from the last applied filter.
    const resetToInitialValue = useCallback(() => {
      setSort(initialValue?.sort ?? 'ASC');
      const nextRange = {
        min: initialValue?.min ?? minAmount,
        max: initialValue?.max ?? maxAmount,
      };
      setRange(nextRange);
      amountSliderRef.current?.updateFilter(nextRange);
    }, [initialValue, minAmount, maxAmount]);

    useImperativeHandle(ref, () => ({
      open: () => {
        resetToInitialValue();
        sheetRef.current?.open();
      },
      close: () => sheetRef.current?.close(),
      scrollTop: () => sheetRef.current?.scrollTop(),
      scrollTo: (y: number) => sheetRef.current?.scrollTo(y),
    }));

    const handleClose = useCallback(() => {
      sheetRef.current?.close();
      onClose?.();
    }, [onClose]);

    const handleApply = useCallback(() => {
      onApply({sort, ...range});
      sheetRef.current?.close();
    }, [onApply, sort, range]);

    const handleSliderChange = useCallback((filter: AmountFilter) => {
      setRange({min: filter.min, max: filter.max});
    }, []);

    const handleInputChange = useCallback(
      (value: string, side: 'min' | 'max') => {
        const parsed = parseInt(value, 10);
        const numeric = Number.isNaN(parsed) ? minAmount : parsed;
        const nextRange = {
          ...range,
          [side]: Math.max(minAmount, Math.min(numeric, maxAmount)),
        };
        setRange(nextRange);
        amountSliderRef.current?.updateFilter(nextRange);
      },
      [range, minAmount, maxAmount]
    );

    const footerComponent = useMemo(
      () => (
        <View style={viewStyle.footerContainer}>
          <Button
            label={{key: 'Close.Button'}}
            appearance="button_large"
            type="secondary_default"
            onPress={handleClose}
            style={viewStyle.footerButton}
          />
          <Button
            label={{key: 'Apply.Button'}}
            appearance="button_large"
            type="primary_default"
            onPress={handleApply}
            style={viewStyle.footerButton}
          />
        </View>
      ),
      [handleClose, handleApply, viewStyle.footerContainer, viewStyle.footerButton]
    );

    return (
      <BottomSheet
        ref={sheetRef}
        footerComponent={footerComponent}
        containerStyle={viewStyle.container}>
        <Button
          iconName="Close"
          appearance="button_small"
          type="icon_action"
          onPress={handleClose}
          style={viewStyle.closeButton}
        />
        <Title
          label={{key: 'neopGlobalGifts.Price.Title'}}
          textSize="XXL"
          weight="bold"
          style={viewStyle.title}
        />

        <RadioGroup
          options={SORT_OPTIONS}
          value={sort}
          onValueChange={(value) => setSort(value as PriceSortOrder)}
          radioPosition="end"
          showSelectionBackground
          withRadius
          withBorder
        />

        <PageSpace size={24} />
        <View style={viewStyle.inputsRow}>
          <InputField
            keyboardType="numeric"
            placeholder={{key: 'neopGlobalGifts.Price.Label1'}}
            value={String(range.min)}
            onTextChange={(value) => handleInputChange(value, 'min')}
            style={viewStyle.input}
            maxLength={6}
          />
          <InputField
            keyboardType="numeric"
            placeholder={{key: 'neopGlobalGifts.Price.Label2'}}
            value={String(range.max)}
            onTextChange={(value) => handleInputChange(value, 'max')}
            style={viewStyle.input}
            maxLength={6}
          />
        </View>

        <PageSpace size={24} />
        <AmountSlider
          ref={amountSliderRef}
          minAmount={minAmount}
          maxAmount={maxAmount}
          initialFilter={range}
          onAmountChanged={handleSliderChange}
        />
      </BottomSheet>
    );
  }
);

export default React.memo(PriceFilterSheet);
