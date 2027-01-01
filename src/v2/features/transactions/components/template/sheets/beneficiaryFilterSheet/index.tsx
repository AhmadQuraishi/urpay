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
import {ListViewRequest, ListViewResponse} from 'src/v2/components/organisms/screenListView';
import {useStyle} from 'src/Theme/useStyle';
import style from './style';
import RadioButton from 'src/v2/components/atoms/radioButton';
import View from 'src/v2/components/atoms/view';
import {SectionListRequest, SectionListResponse} from 'src/v2/components/organisms/screenSectionList';

export interface BeneficiaryItem {
  id: string;
  name: string;
  identifier: string;
  avatar?: {
    text?: string;
    badgeIconName?: string;
    badgeCountryCode?: string;
  };
}

export interface BeneficiaryFilterSheetProps {
  fetchData: (request: SectionListRequest) => Promise<SectionListResponse<BeneficiaryItem>>;
  filterType?: string;
  onConfirm?: (selectedId: string | null, selectedName?: string, filterType?: string) => void;
  onCancel?: () => void;
  pageCount?: number;
  skeletonNumber?: number;
}

export interface IBeneficiaryFilterSheetRef {
  open: (initialSelectedId?: string, filterType?: string) => void;
  close: () => void;
  reset: () => void;
}

const BeneficiaryFilterSheet = forwardRef<IBeneficiaryFilterSheetRef, BeneficiaryFilterSheetProps>(
  ({fetchData, filterType: propFilterType, onConfirm, onCancel, pageCount = 20, skeletonNumber = 5}, ref) => {
    const viewStyle = useStyle(style);
    const sheetRef = useRef<BottomSheetRef>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [selectedName, setSelectedName] = useState<string | undefined>(undefined);
    const [initialSelectedId, setInitialSelectedId] = useState<string | null>(null);
    const [version, setVersion] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState<string>('');
    // Use ref for filter type to ensure it's immediately available (no async state update)
    const currentFilterTypeRef = useRef<string | undefined>(propFilterType);
    const itemsMapRef = useRef<Map<string, BeneficiaryItem>>(new Map());

    const open = useCallback((initialId?: string, filterType?: string) => {
        if (filterType) {
          currentFilterTypeRef.current = filterType;
        }
        if (initialId) {
          setSelectedId(initialId);
          setInitialSelectedId(initialId);
          const item = itemsMapRef.current.get(initialId);
          if (item) {
            setSelectedName(item.name);
          }
        } else {
          setInitialSelectedId(selectedId);
        }
        setSearchQuery('');
        setVersion(Date.now().toString());
        sheetRef.current?.open();
    }, [selectedId]);

    const close = useCallback(() => {
      sheetRef.current?.close();
    }, []);

    useImperativeHandle(ref, () => ({
      open,
      close,
      reset: () => {
        setSelectedId(null);
        setSelectedName(undefined);
        setInitialSelectedId(null);
        itemsMapRef.current.clear();
      },
    }));

    const handleCancel = useCallback(() => {
      setSelectedId(initialSelectedId);
      close();
      onCancel?.();
    }, [initialSelectedId, close, onCancel]);

    const handleConfirm = useCallback(() => {
      close();
      onConfirm?.(selectedId, selectedName, currentFilterTypeRef.current);
    }, [selectedId, selectedName, onConfirm, close]);

    const handleClear = useCallback(() => {
      setSelectedId(null);
      setSelectedName(undefined);
    }, []);

    const handleValueChange = useCallback((value: string) => {
        if (selectedId === value) {
          setSelectedId(null);
          setSelectedName(undefined);
        } else {
          setSelectedId(value);
          const item = itemsMapRef.current.get(value);
          setSelectedName(item?.name);
        }
    }, [selectedId]);

    const handleSearchChange = useCallback((text: string) => {
      setSearchQuery(text);
      setVersion(Date.now().toString());
    }, []);

    const renderItem = useCallback(
      (item: BeneficiaryItem, _index: number) => {
        itemsMapRef.current.set(item.id, item);

        if (selectedId === item.id && !selectedName) {
          setSelectedName(item.name);
        }

        const label = item.identifier ? `${item.name}\n${item.identifier}` : item.name;
        return (
          <View style={viewStyle.radioItem}>
            <RadioButton
              id={item.id}
              selected={selectedId === item.id}
              label={label}
              avatar={{
                text: item.avatar?.text || item.name?.charAt(0) || '',
                size: 'small',
                badgeIconName: item.avatar?.badgeIconName,
                badgeCountryCode: item.avatar?.badgeCountryCode,
              }}
              onSelect={handleValueChange}
              showSelectionBackground={true}
              size="large"
            />
          </View>
        );
      },
      [selectedId, selectedName, handleValueChange, viewStyle.radioItem],
    );

    // Adapt SectionListRequest/Response fetchData to ListViewRequest/Response
    const wrappedFetchData = useCallback(
      async (request?: ListViewRequest): Promise<ListViewResponse<BeneficiaryItem>> => {
        const response = await fetchData({
          search: searchQuery || request?.search,
          filter: request?.filter,
          pagination: request?.pagination,
        });
        // Flatten sections into a flat list
        const flatData = response.data?.flatMap((section) => section.data) || [];
        return {
          data: flatData,
          pagination: response.pagination,
        };
      },
      [fetchData, searchQuery],
    );

    const headerProps = useMemo(
      () => ({
        closeIndicator: 'CUSTOM' as const,
        headerLabel: {key: 'Beneficiary.Tab'} as const,
        rightActions: [
          {
            label: {key: 'Clear.Button'} as const,
            onPress: handleClear,
            type: 'text_action' as const,
          },
        ],
      }),
      [handleClear],
    );

    const searchProps = useMemo(
      () => ({
        placeholderKey: 'Search.Placeholder',
        onSearchChange: handleSearchChange,
      }),
      [handleSearchChange],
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
          disabled: selectedId === null,
        },
      }),
      [handleCancel, handleConfirm, selectedId],
    );

    return (
      <SheetWithListView
        ref={sheetRef}
        fetchData={wrappedFetchData}
        renderItem={renderItem}
        headerProps={headerProps}
        searchProps={searchProps}
        footerProps={footerProps}
        emptyViewProps={{
          iconName: 'EssentialsSearch',
          titleKey: {key: 'neopTransactions.Result.Title'},
          subTitleKey: {key: 'neopTransactions.Result.Description'},
        }}
        refreshable={true}
        skeletonNumber={skeletonNumber}
        onClose={onCancel}
      />
    );
  },
);

export default React.memo(BeneficiaryFilterSheet);
