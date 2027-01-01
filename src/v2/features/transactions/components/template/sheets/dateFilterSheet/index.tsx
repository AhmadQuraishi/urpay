import React, {
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
  useMemo,
  useCallback,
} from 'react';
import CustomDatePicker, {
  CustomDatePickerRef,
} from 'src/v2/components/molecules/customDatePicker';
import {DatePickerMode} from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/enum';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import style from './style';
import {useStyle} from 'src/Theme/useStyle';
import Button from 'src/v2/components/atoms/button';
import {IFlexablePickerOnClick} from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/interface';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';

export interface DateFilterSheetProps {
  onConfirm?: (fromDate?: string, toDate?: string) => void;
  onCancel?: () => void;
}

export interface DateFilterSheetRef {
  open: (fromDate?: string, toDate?: string) => void;
  close: () => void;
  reset: () => void;
}

const DateFilterSheet = forwardRef<DateFilterSheetRef, DateFilterSheetProps>(
  ({onConfirm, onCancel}, ref) => {
    const viewStyle = useStyle(style);
    const bottomSheetRef = useRef<BottomSheetRef>(null);

    const fromRef = useRef<CustomDatePickerRef>(null);
    const toRef = useRef<CustomDatePickerRef>(null);

    const [fromDate, setFromDate] = useState<string | undefined>();
    const [toDate, setToDate] = useState<string | undefined>();
    const [initialState, setInitialState] = useState<{
      fromDate?: string;
      toDate?: string;
    }>({});

    useImperativeHandle(ref, () => ({
      open: (initialFromDate?: string, initialToDate?: string) => {
        // If initial values provided, use them; otherwise use current state
        const from = initialFromDate || fromDate;
        const to = initialToDate || toDate;
        if (initialFromDate !== undefined) {
          setFromDate(initialFromDate);
        }
        if (initialToDate !== undefined) {
          setToDate(initialToDate);
        }
        setInitialState({fromDate: from, toDate: to});
        bottomSheetRef.current?.open();
      },
      close: () => bottomSheetRef.current?.close(),
      reset: () => {
        setFromDate(undefined);
        setToDate(undefined);
        setInitialState({});
        fromRef.current?.reset();
        toRef.current?.reset();
      },
    }));

    const handleCancel = useCallback(() => {
      setFromDate(initialState.fromDate);
      setToDate(initialState.toDate);

      if (!initialState.fromDate) {
        fromRef.current?.reset();
      }
      if (!initialState.toDate) {
        toRef.current?.reset();
      }

      bottomSheetRef.current?.close();
      onCancel?.();
    }, [initialState, onCancel]);

    const handleConfirm = useCallback(() => {
      bottomSheetRef.current?.close();
      onConfirm?.(fromDate, toDate);
    }, [fromDate, toDate, onConfirm]);

    const handleFromChange: IFlexablePickerOnClick = ({startDate}) => {
      if (!startDate) {
        setFromDate(undefined);
        return;
      }

      setFromDate(startDate.toISOString());

      if (toDate && new Date(toDate) < startDate) {
        setToDate(undefined);
        toRef.current?.reset();
      }
    };

    const handleToChange: IFlexablePickerOnClick = ({startDate}) => {
      if (!startDate) {
        setToDate(undefined);
        return;
      }

      if (fromDate && startDate < new Date(fromDate)) {
        console.warn('To Date cannot be earlier than From Date');
        toRef.current?.reset();
        setToDate(undefined);
        return;
      }

      setToDate(startDate.toISOString());
    };

    const isApplyDisabled = useMemo(() => {
      return !fromDate && !toDate;
    }, [fromDate, toDate]);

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
      <BottomSheet ref={bottomSheetRef} footerComponent={footer} sheetSize="L">
        <View style={viewStyle.container}>
          <View>
            <Text
              label={{key: 'neopTransactions.DateFilt.Title'}}
              textSize="XXL"
              color={viewStyle.content_heading}
            />
            <Text
              label={{key: 'neopTransactions.DateFilt.Description'}}
              textSize="M"
              color={viewStyle.content_paragraph}
            />
          </View>

          <CustomDatePicker
            ref={fromRef}
            label={{key: 'neopTransactions.DateFilt.Placeholder2'}}
            mode={DatePickerMode.DAY_MONTH_YEAR}
            withRange={false}
            isHijri={false}
            onChange={handleFromChange}
            initialDate={fromDate ? new Date(fromDate) : undefined}
          />

          <CustomDatePicker
            ref={toRef}
            label={{key: 'neopTransactions.DateFilt.Placeholder1'}}
            mode={DatePickerMode.DAY_MONTH_YEAR}
            withRange={false}
            isHijri={false}
            onChange={handleToChange}
            initialDate={toDate ? new Date(toDate) : undefined}
            initialStartDate={fromDate ? new Date(fromDate) : undefined}
          />
        </View>
      </BottomSheet>
    );
  }
);

export default React.memo(DateFilterSheet);
