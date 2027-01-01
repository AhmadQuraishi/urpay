import React, {
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
  useCallback,
  useMemo,
} from 'react';
import CustomDatePicker, {
  CustomDatePickerRef,
} from 'src/v2/components/molecules/customDatePicker';
import {DatePickerMode} from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/enum';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import {useStyle} from 'src/Theme/useStyle';
import Button from 'src/v2/components/atoms/button';
import {IFlexablePickerOnClick} from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/interface';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import style from './style';
import {useAccountStatementController} from './useController';

export interface AccountStatementSheetProps {
  onPdfGenerated?: (pdfUrl: string, headerTitle: string) => void;
  onCancel?: () => void;
}

export interface AccountStatementSheetRef {
  open: () => void;
  close: () => void;
  reset: () => void;
}

const AccountStatementSheet = forwardRef<
  AccountStatementSheetRef,
  AccountStatementSheetProps
>(({onPdfGenerated, onCancel}, ref) => {
  const viewStyle = useStyle(style);
  const bottomSheetRef = useRef<BottomSheetRef>(null);
  const fromRef = useRef<CustomDatePickerRef>(null);
  const toRef = useRef<CustomDatePickerRef>(null);

  const [fromDate, setFromDate] = useState<string | undefined>();
  const [toDate, setToDate] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [initialState, setInitialState] = useState<{
    fromDate?: string;
    toDate?: string;
  }>({});

  const {generateStatement} = useAccountStatementController();

  useImperativeHandle(ref, () => ({
    open: () => {
      // Preserve current state as initial state when opening
      setInitialState({fromDate, toDate});
      bottomSheetRef.current?.open();
    },
    close: () => {
      setLoading(false);
      bottomSheetRef.current?.close();
    },
    reset: () => {
      setFromDate(undefined);
      setToDate(undefined);
      setInitialState({});
      fromRef.current?.reset();
      toRef.current?.reset();
      setLoading(false);
    },
  }));

  const handleCancel = useCallback(() => {
    // Restore to initial state when canceling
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

  const handleConfirm = useCallback(async () => {
    if (!fromDate || !toDate) {
      return;
    }

    setLoading(true);
    const result = await generateStatement(fromDate, toDate);
    setLoading(false);

    if (result) {
      bottomSheetRef.current?.close();
      onPdfGenerated?.(result.pdfUrl, result.headerTitle);
    }
  }, [fromDate, toDate, generateStatement, onPdfGenerated]);

  const handleFromChange: IFlexablePickerOnClick = ({startDate}) => {
    if (!startDate) {
      setFromDate(undefined);
      return;
    }

    setFromDate(startDate.toISOString());

    // If toDate is earlier than new fromDate, reset toDate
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

    // If toDate is earlier than fromDate, reset and warn
    if (fromDate && startDate < new Date(fromDate)) {
      toRef.current?.reset();
      setToDate(undefined);
      return;
    }

    setToDate(startDate.toISOString());
  };

  const isApplyDisabled = useMemo(() => {
    return !fromDate || !toDate || loading;
  }, [fromDate, toDate, loading]);

  const maxDate = useMemo(() => new Date(), []);

  const footer = useMemo(() => {
    return (
      <View style={viewStyle.inputsRow}>
        <Button
          style={viewStyle.button}
          label={{key: 'Close.Button'}}
          appearance="button_medium"
          type="secondary_default"
          onPress={handleCancel}
          disabled={loading}
        />
        <Button
          style={viewStyle.button}
          label={{key: 'Apply.Button'}}
          appearance="button_medium"
          type="primary_default"
          onPress={handleConfirm}
          loading={loading}
          disabled={isApplyDisabled}
        />
      </View>
    );
  }, [handleCancel, handleConfirm, loading, isApplyDisabled, viewStyle]);

  return (
    <BottomSheet ref={bottomSheetRef} footerComponent={footer} sheetSize="L">
      <View style={viewStyle.container}>
        <View style={viewStyle.labelStyle}>
          <Text
            label={{key: 'neopTransactions.Statment.Title'}}
            textSize="XXL"
            color={viewStyle.content_heading}
          />
          <Text
            label={{key: 'neopTransactions.Statment.Description'}}
            textSize="M"
            color={viewStyle.content_paragraph}
          />
        </View>

        <View style={viewStyle.datePickersRow}>
          <View style={viewStyle.datePickerWrapper}>
            <CustomDatePicker
              ref={fromRef}
              label={{key: 'neopTransactions.DateFilt.Placeholder2'}}
              mode={DatePickerMode.DAY_MONTH_YEAR}
              withRange={false}
              isHijri={false}
              onChange={handleFromChange}
              initialDate={fromDate ? new Date(fromDate) : undefined}
              initialEndDate={maxDate}
            />
          </View>
          <View style={viewStyle.datePickerWrapper}>
            <CustomDatePicker
              ref={toRef}
              label={{key: 'neopTransactions.DateFilt.Placeholder1'}}
              mode={DatePickerMode.DAY_MONTH_YEAR}
              withRange={false}
              isHijri={false}
              onChange={handleToChange}
              initialDate={toDate ? new Date(toDate) : undefined}
              initialStartDate={fromDate ? new Date(fromDate) : undefined}
              initialEndDate={maxDate}
            />
          </View>
        </View>
      </View>
    </BottomSheet>
  );
});

export default React.memo(AccountStatementSheet);
