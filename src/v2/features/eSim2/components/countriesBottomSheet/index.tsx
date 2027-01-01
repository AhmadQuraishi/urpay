import React, { useCallback, useRef, useEffect } from 'react';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import SheetWithSectionList from 'src/v2/components/templates/sheets/sheetWithSectionList';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import CellView from 'src/v2/components/molecules/cellView';
import { groupItemsAlphabetically, getESimAvatarProps, getLocalizedName } from '../../utils';

// Generic type for items - can be countries, regions, or anything else
type SelectorItem = {
  code?: string;
  name?: string;
  regionCode?: string;
  regionName?: string;
  countryCode?: string;
  countryName?: string;
  [key: string]: any;
};

export interface ICountriesBottomSheetProps {
  countries?: Array<{ code: string; name: string }>; // Legacy prop for backward compatibility
  items?: SelectorItem[]; // New generic prop
  isVisible: boolean;
  onClose: () => void;
  onCountrySelect?: (country: { code: string; name: string }) => void; // Legacy
  onItemSelect?: (item: SelectorItem) => void; // New generic handler
  withDragHandle?: boolean;
  title?: LabelTranslationType;
  subtitle?: LabelTranslationType;
  closeButton?: boolean;
  snapPoint?: number;
  // Optional custom rendering functions
  getItemKey?: (item: SelectorItem) => string;
  getItemName?: (item: SelectorItem) => string;
}

const CountriesBottomSheet: React.FC<ICountriesBottomSheetProps> = ({
  countries,
  items,
  isVisible,
  onClose,
  onCountrySelect,
  onItemSelect,
  withDragHandle = true,
  title,
  subtitle,
  closeButton = false,
  getItemKey,
  getItemName,
}) => {
  const bottomSheetRef = useRef<BottomSheetRef>(null);

  // Use countries prop if provided (backward compatibility), otherwise use items
  const actualItems = items || (countries || []);
  const isInteractive = !!(onCountrySelect || onItemSelect);

  // Open bottom sheet when visibility changes
  useEffect(() => {
    if (isVisible) {
      bottomSheetRef.current?.open();
    } else {
      bottomSheetRef.current?.close();
    }
  }, [isVisible]);

  // Default key extractor
  const defaultGetItemKey = useCallback((item: SelectorItem) => {
    return item.code || item.regionCode || item.countryCode || String(item);
  }, []);

  // Default name extractor
  const defaultGetItemName = useCallback((item: SelectorItem) => {
    return getLocalizedName(item);
  }, []);

  const keyExtractor = getItemKey || defaultGetItemKey;
  const nameExtractor = getItemName || defaultGetItemName;

  const groupingFunction = useCallback(
    (data: any[]) => {
      return groupItemsAlphabetically(data, nameExtractor, keyExtractor).map(
        (section, index) => ({
          title:  section.title ,
          data: section.data.map((item) => ({
            ...item,
            displayName: nameExtractor(item),
          })),
          index,
        })
      );
    },
    [nameExtractor, keyExtractor]
  );

  const fetchData = useCallback(async () => {
    return { data: actualItems as any };
  }, [actualItems]);

  const handleItemPress = useCallback(
    (item: any) => {
      if (onItemSelect) {
        onItemSelect(item);
      } else if (onCountrySelect) {
        // Backward compatibility - convert to country format
        onCountrySelect({ code: keyExtractor(item), name: item.name || item.displayName });
      }
      bottomSheetRef.current?.close();
    },
    [onItemSelect, onCountrySelect, keyExtractor]
  );

  const renderItem = useCallback(
    (item: any) => {
      const itemKey = keyExtractor(item);
      const props = getESimAvatarProps(item.name || item.displayName || '');
      const avatarProps = { avatar: props };

      return (
        <CellView
          id={itemKey}
          item={item}
          onPress={isInteractive ? () => handleItemPress(item) : undefined}
          title={{ key: item.displayName }}
          {...avatarProps}
        />
      );
    },
    [keyExtractor, isInteractive, handleItemPress]
  );

  return (
    <SheetWithSectionList
      ref={bottomSheetRef}
      onClose={onClose}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      headerProps={{
        headerLabel: title,
        subTitleLabel: subtitle,
      }}
      closeButton={closeButton}
      withDragHandle={true}
      skeletonNumber={0}
    />
  );
};

export default CountriesBottomSheet;
