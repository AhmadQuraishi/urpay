import {forwardRef, useCallback, useMemo, useState} from 'react';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {IDropDownOption} from 'src/v2/components/organisms/form/dropDownListField';
import React from 'react';
import {RADIO_SIZE} from 'src/v2/components/atoms/radioBase/constants';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import CellView from 'src/v2/components/molecules/cellView';
import SheetWithListView from '../sheetWithListView';
import {ISearchBarProps} from 'src/v2/components/molecules/searchBar';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';

export interface IDropdownSheetProps {
  isOpen?: boolean;
  onClose?: () => void;
  title?: LabelTranslationType;
  subtitle?: LabelTranslationType;
  options: IDropDownOption[];
  /** Optional: when provided, used for paginated fetching instead of static options */
  fetchData?: (
    request: ListViewRequest
  ) => Promise<ListViewResponse<IDropDownOption>>;
  selected?: IDropDownOption;
  onOptionSelect: (option: IDropDownOption) => void;
  showCloseButton?: boolean;
  renderOption?: (
    option: IDropDownOption,
    selected: boolean,
    onSelect: (option: IDropDownOption) => void
  ) => React.ReactElement | null;
  saveButtonLabel?: LabelTranslationType;
  closeButtonLabel?: LabelTranslationType;
  footerChildren?: React.ReactNode;
  /** When provided, shows a search bar to filter options */
  searchProps?: ISearchBarProps;
}

const DropdownSheet = forwardRef<BottomSheetRef, IDropdownSheetProps>(
  (
    {
      isOpen,
      onClose,
      title,
      subtitle,
      options,
      fetchData: fetchDataProp,
      selected,
      onOptionSelect,
      showCloseButton = true,
      renderOption,
      saveButtonLabel,
      closeButtonLabel,
      footerChildren,
      searchProps,
    },
    ref
  ) => {
    const [selectedOption, setSelectedOption] = useState<
      IDropDownOption | undefined
    >(selected);

    React.useEffect(() => {
      setSelectedOption(selected);
    }, [selected]);

    const handleOptionSelect = useCallback((option: IDropDownOption) => {
      setSelectedOption(option);
    }, []);

    const renderItem = useCallback(
      (item: IDropDownOption, index: number): React.JSX.Element => {
        const isSelected = selectedOption?.value === item.value;
        return (
          <CellView
            id={item.value}
            cellViewStyle={{minHeight: 70}}
            title={item.label}
            titleProps={{numberOfLines: 2}}
            radioButtonProps={{
              id: item,
              selected: isSelected,
              onSelect: (item) => {
                handleOptionSelect(item);
              },
              // showSelectionBackground: true,
              size: RADIO_SIZE.LARGE,
            }}
          />
        );
      },
      [selectedOption, handleOptionSelect, renderOption]
    );

    const fetchData = useCallback(
      (request: ListViewRequest) => {
        if (fetchDataProp) {
          return fetchDataProp(request);
        }
        let filteredOptions = options;
        if (searchProps && request?.search) {
          const searchLower = request.search.toLowerCase();
          filteredOptions = options.filter((option) => {
            const labelText =
              typeof option.label === 'string'
                ? option.label
                : option.label?.key || '';
            return (
              labelText.toLowerCase().includes(searchLower) ||
              option.value?.toLowerCase().includes(searchLower)
            );
          });
        }
        return Promise.resolve({
          data: filteredOptions,
          pagination: null,
        });
      },
      [options, fetchDataProp, searchProps]
    );

    const headerProps = useMemo(() => {
      return {
        headerLabel: title,
        subTitleLabel: subtitle,
        // closeIndicator: 'DISMISS',
        // onDismiss: () => {
        //   if (onClose) {
        //     onClose();
        //   }

        // }
      };
    }, [title, subtitle]);

    const footerProps = useMemo(() => {
      return {
        children: footerChildren,
        horizontal: true,
        primaryButton: {
          label: saveButtonLabel || {key: 'Save.Button'},
          onPress: () => {
            if (selectedOption) {
              onOptionSelect(selectedOption);
            }
          },
        },
        secondaryButton: showCloseButton && {
          label: closeButtonLabel || {key: 'Close.Button'},
          onPress: onClose ?? (() => {}),
        },
      };
    }, [
      saveButtonLabel,
      closeButtonLabel,
      showCloseButton,
      onClose,
      onOptionSelect,
      selectedOption,
      footerChildren,
    ]);

    return (
      <SheetWithListView<IDropDownOption>
        ref={ref}
        onClose={onClose}
        headerProps={headerProps}
        footerProps={footerProps}
        searchProps={searchProps}
        renderItem={renderItem}
        fetchData={fetchData}
      />
    );
  }
);

export default React.memo(DropdownSheet);
