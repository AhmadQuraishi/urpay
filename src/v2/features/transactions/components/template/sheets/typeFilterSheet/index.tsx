import React, {
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
  useMemo,
  useCallback,
} from 'react';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import SheetWithListView from 'src/v2/components/templates/sheets/sheetWithListView';
import {ListViewResponse} from 'src/v2/components/organisms/screenListView';
import style from './style';
import {useStyle} from 'src/Theme/useStyle';
import RadioButton from 'src/v2/components/atoms/radioButton';
import View from 'src/v2/components/atoms/view';
import {
  TRANSACTION_CATEGORIES,
  TransactionCategoryOption,
} from 'src/v2/features/transactions/constants/constants';

export interface ITypeFilterSheetProps {
  data?: TransactionCategoryOption[];
  onConfirm?: (selectedIds: string[]) => void;
  onCancel?: () => void;
}

export interface ITypeFilterSheetRef {
  open: () => void;
  close: () => void;
  reset: () => void;
}

const TypeFilterSheet = forwardRef<ITypeFilterSheetRef, ITypeFilterSheetProps>(
  ({data = TRANSACTION_CATEGORIES, onConfirm, onCancel}, ref) => {
    const viewStyle = useStyle(style);
    const sheetRef = useRef<BottomSheetRef>(null);
    const [selectedValues, setSelectedValues] = useState<string[]>([]);
    const [initialState, setInitialState] = useState<string[]>([]);

    useImperativeHandle(ref, () => ({
      open: () => {
        setInitialState([...selectedValues]);
        sheetRef.current?.open();
      },
      close: () => sheetRef.current?.close(),
      reset: () => {
        setSelectedValues([]);
        setInitialState([]);
      },
    }));

    const handleCancel = useCallback(() => {
      setSelectedValues(initialState);
      sheetRef.current?.close();
      onCancel?.();
    }, [initialState, onCancel]);

    const handleConfirm = useCallback(() => {
      const limitedValues = selectedValues.slice(0, 3);
      sheetRef.current?.close();
      onConfirm?.(limitedValues);
    }, [selectedValues, onConfirm]);

    const handleClear = useCallback(() => {
      setSelectedValues([]);
    }, []);

    const handleValueChange = useCallback((value: string) => {
      setSelectedValues((prev) => {
        if (prev.includes(value)) {
          return prev.filter((v) => v !== value);
        } else {
          if (prev.length >= 3) {
            return prev;
          }
          return [...prev, value];
        }
      });
    }, []);

    const isApplyDisabled = useMemo(() => {
      return selectedValues.length === 0;
    }, [selectedValues]);

    const fetchData = useCallback(
      async (): Promise<ListViewResponse<TransactionCategoryOption>> => ({
        data: data || [],
        pagination: null,
      }),
      [data],
    );

    const renderItem = useCallback(
      (item: TransactionCategoryOption, _index: number) => {
        const isSelected = selectedValues.includes(item.value);
        const isDisabled = !isSelected && selectedValues.length >= 3;

        return (
          // <View style={viewStyle.radioItem}>
            <RadioButton
              id={item.value}
              selected={isSelected}
              label={{
                key: item.label
              }}
              type="primary"
              showSelectionBackground
              withRadius = {true}
              size="large"
              onSelect={() => {
                if (!isDisabled) {
                  handleValueChange(item.value);
                }
              }}
              avatar={{
                iconName: item.iconName,
                backgroundColor: viewStyle.background_default,
                fill: viewStyle.content_body,
                size: 'small',
              }}
            />
          // </View>
        );
      },
      [selectedValues, handleValueChange, viewStyle],
    );

    const headerProps = useMemo(
      () => ({
        closeIndicator: 'CUSTOM' as const,
        headerLabel: {key: 'neopTransactions.ByType.Title'} as const,
        subTitleLabel: {key:"neopTransactions.ByType.Description"},
        rightActions: [
          {
            label: {key: 'Clear.Button'} as const,
            onPress: handleClear,
            type: 'text_action' as const,
          },
        ],
      }),
      [selectedValues.length, handleClear],
    );

    const footerProps = useMemo(
      () => ({
        horizontal: true,
        secondaryButton: {
          label: {key: 'Close.Button'} as const,
          onPress: handleCancel,
        },
        primaryButton: {
          label: {key: 'Apply.Button'} as const,
          onPress: handleConfirm,
          disabled: isApplyDisabled,
        },
      }),
      [handleCancel, handleConfirm, isApplyDisabled],
    );

    return (
      <SheetWithListView
        ref={sheetRef}
        fetchData={fetchData}
        renderItem={renderItem}
        headerProps={headerProps}
        footerProps={footerProps}
        onClose={onCancel}
      />
    );
  },
);

export default React.memo(TypeFilterSheet);
