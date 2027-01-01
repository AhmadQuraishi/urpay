import React, { useState, useEffect, useRef, useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'src/Theme/useTheme';
import BottomSheet, { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import { RadioGroup } from 'src/v2/components/organisms/radioGroup';
import { SORT_OPTIONS, FILTER_OPTIONS } from '../../utils/constants';
import { BUTTON_TYPES, BUTTON_APPEARANCE } from 'src/v2/components/atoms/button/constants';
import Sheet from 'src/v2/components/templates/sheets/sheet';

interface FilterSheetProps {
  visible: boolean;
  onClose: () => void;
  onApply: (sortOption?: string, filterOption?: string) => void;
  initialSort?: string;
  initialFilter?: string;
}

const FilterSheet: React.FC<FilterSheetProps> = ({
  visible,
  onClose,
  onApply,
  initialSort,
  initialFilter,
}) => {
  const { t } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const sheetRef = useRef<BottomSheetRef>(null);

  const [selectedSort, setSelectedSort] = useState<string | undefined>(
    initialSort
  );
  const [selectedFilter, setSelectedFilter] = useState<string | undefined>(
    initialFilter
  );

  useEffect(() => {
    if (visible) {
      sheetRef.current?.open();
    } else {
      sheetRef.current?.close();
    }
  }, [visible]);

  useEffect(() => {
    setSelectedSort(initialSort);
    setSelectedFilter(initialFilter);
  }, [initialSort, initialFilter]);

  const handleApply = () => {
    onApply(selectedSort, selectedFilter);
    onClose();
  };

  const handleReset = () => {
    setSelectedSort(undefined);
    setSelectedFilter(undefined);
    onApply(undefined, undefined);
    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  const handleSortChange = (value: string) => {
    setSelectedSort((prev) => (prev === value ? undefined : value));
  };

  const handleFilterChange = (value: string) => {
    setSelectedFilter((prev) => (prev === value ? undefined : value));
  };

  const sortOptions = useMemo(
    () =>
      SORT_OPTIONS.map((option) => ({
        value: option.value,
        label: { key: option.label },
      })),
    []
  );

  const filterOptions = useMemo(
    () =>
      FILTER_OPTIONS.map((option) => ({
        value: option.value,
        label: { key: option.label },
      })),
    []
  );

  const footerComponent = (
    <View style={styles.actions}>
      <Button
        label={t('Cancel.Button')}
        onPress={handleCancel}
        type={BUTTON_TYPES.SECONDARY_DEFAULT}
        appearance={BUTTON_APPEARANCE.LARGE}
        style={{ flex: 1, marginRight: 8 }}
      />
      <Button
        label={t('Apply.Button')}
        onPress={handleApply}
        type={BUTTON_TYPES.PRIMARY_DEFAULT}
        appearance={BUTTON_APPEARANCE.LARGE}
        style={{ flex: 1, marginLeft: 8 }}
      />
    </View>
  );

  return (
    <Sheet
      ref={sheetRef}
      onClose={onClose}
      withDragHandle={true}
      footerComponent={footerComponent}>
      <View>
        <View style={styles.header}>
          <Text
            label={t('neopOffers.Filter.Title')}
            textSize="XXL"
            weight="bold"
            color={AppStylesV2.content_heading}
          />
          <TouchableOpacity onPress={handleReset}>
            <Text
              label={t('Reset.Button')}
              textSize="M"
              weight="medium"
              color={AppStylesV2.primary}
            />
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.scrollView}>
          {/* Sort By Section */}
          <View style={styles.section}>
            <Text
              label={t('neopOffers.Filter.Section1')}
              textSize="M"
              weight="bold"
              color={AppStylesV2.content_heading}
              style={styles.sectionTitle}
            />
            <RadioGroup
              options={sortOptions}
              value={selectedSort}
              onValueChange={handleSortChange}
              showSelectionBackground={true}
              withRadius={true}
            />
          </View>

          {/* Filter By Type Section */}
          <View style={styles.section}>
            <Text
              label={t('neopOffers.Filter.Section2')}
              textSize="M"
              weight="bold"
              color={AppStylesV2.content_heading}
              style={styles.sectionTitle}
            />
            <RadioGroup
              options={filterOptions}
              value={selectedFilter}
              onValueChange={handleFilterChange}
              showSelectionBackground={true}
              withRadius={true}
            />
          </View>
        </ScrollView>
      </View>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scrollView: {
    marginTop: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
    alignSelf: 'flex-start',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 16,
    marginHorizontal: 16,
    marginBottom: 32,
  },
});

export default FilterSheet;

