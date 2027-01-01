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
import {useStyle} from 'src/Theme/useStyle';
import style from './style';
import CardCheckItem from 'src/v2/features/transactions/components/molecules/cardCheckItem';
import remoteConfig from 'urpay/utils/remoteConfig';

export interface CardFilterSheetProps {
  data: any;
  onConfirm?: (selectedIds: string[]) => void;
  onCancel?: () => void;
}

export interface ICardFilterSheetRef {
  open: () => void;
  close: () => void;
  reset: () => void;
}

const CardFilterSheet = forwardRef<ICardFilterSheetRef, CardFilterSheetProps>(
  ({data, onConfirm, onCancel}, ref) => {
    const viewStyle = useStyle(style);
    const sheetRef = useRef<BottomSheetRef>(null);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [initialSelectedIds, setInitialSelectedIds] = useState<string[]>([]);

    useImperativeHandle(ref, () => ({
      open: () => {
        setInitialSelectedIds([...selectedIds]);
        sheetRef.current?.open();
      },
      close: () => sheetRef.current?.close(),
      reset: () => {
        setSelectedIds([]);
        setInitialSelectedIds([]);
      },
    }));

    const handleToggle = useCallback((id: string) => {
      setSelectedIds((prev) => {
        if (prev.includes(id)) {
          return prev.filter((x) => x !== id);
        } else {
          if (prev.length >= 3) {
            return prev;
          }
          return [...prev, id];
        }
      });
    }, []);

    const handleCancel = useCallback(() => {
      setSelectedIds(initialSelectedIds);
      sheetRef.current?.close();
      onCancel?.();
    }, [initialSelectedIds, onCancel]);

    const handleConfirm = useCallback(() => {
      const limitedIds = selectedIds.slice(0, 3);
      sheetRef.current?.close();
      onConfirm?.(limitedIds);
    }, [selectedIds, onConfirm]);

    const handleClear = useCallback(() => {
      setSelectedIds([]);
    }, []);

    const cardConfigs = useMemo(() => remoteConfig.getCardsConfigV2(), []);

    const isApplyDisabled = useMemo(() => {
      return selectedIds.length === 0;
    }, [selectedIds]);

    const fetchData = useCallback(
      async (): Promise<ListViewResponse<any>> => ({
        data: data || [],
        pagination: null,
      }),
      [data],
    );

    const renderItem = useCallback(
      (item: any, _index: number) => {
        const isChecked = selectedIds.includes(item.id);
        const isDisabled = !isChecked && selectedIds.length >= 3;

        return (
          <CardCheckItem
            imageName={
              cardConfigs[item.cardProduct?.productCode]?.images?.benefitsUrl
            }
            text={cardConfigs[item.cardProduct?.productCode]?.name || ''}
            checked={isChecked}
            onChange={() => {
              if (!isDisabled) {
                handleToggle(item.id);
              }
            }}
            disabled={isDisabled}
            style={viewStyle.cardItem}
          />
        );
      },
      [cardConfigs, selectedIds, handleToggle, viewStyle.cardItem],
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

    const headerProps = useMemo(
      () => ({
        closeIndicator: 'CUSTOM' as const,
        headerLabel: {key: 'neopTransactions.CardType.Title'} as const,
        subTitleLabel: {key: "neopTransactions.ByType.Description"},
        rightActions: [
          {
            label: {key: 'Clear.Button'} as const,
            onPress: handleClear,
            type: 'text_action' as const,
          },
        ],
      }),
      [handleClear]
    );

    return (
      <SheetWithListView
        ref={sheetRef}
        fetchData={fetchData}
        renderItem={renderItem}
        footerProps={footerProps}
        headerProps={headerProps}
        onClose={onCancel}
      />
    );
  },
);

export default React.memo(CardFilterSheet);
