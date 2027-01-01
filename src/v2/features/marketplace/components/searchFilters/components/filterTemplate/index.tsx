import React, {useState, useMemo, useCallback} from 'react';
import {View} from 'react-native';
import Text from 'src/v2/components/atoms/text';
import {Categories, Price, SortBy, VoucherType} from 'src/v2/features/marketplace/components/searchFilters/components/templates';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {PriceFilter} from 'src/v2/features/marketplace/components/searchFilters/components/templates/mixed/price';
import DeviceType from 'src/v2/features/marketplace/components/searchFilters/components/templates/physical/deviceType';
import {CategoryType} from 'src/v2/features/marketplace/components/searchFilters/components/templates/mixed/categories';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_APPEARANCE,
  BUTTON_TYPES,
} from 'src/v2/components/atoms/button/constants';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';
import Brands from 'src/v2/features/marketplace/components/searchFilters/components/templates/physical/brand';

type FilterTemplateProps = {
  onClose: () => void;
  onApply: (value?: string | PriceFilter | CategoryType) => void;
  initialValue?: string | PriceFilter | CategoryType;
  selectedCategoryId?: string;
  templateType: TemplateType;
  isPhysicalProduct: boolean | undefined;
};
export type TemplateType =
  | 'sortBy'
  | 'category' // main Category
  | 'voucherType' // sub Category type for digital products
  | 'deviceType' // sub Category for physical products
  | 'brands' // sub Categories after you choose device type
  | 'price';

const FilterTemplate = ({
  onClose,
  onApply,
  initialValue,
  selectedCategoryId,
  templateType = 'sortBy',
  isPhysicalProduct = undefined,
}: FilterTemplateProps) => {
  const viewStyle = useStyle(styles);
  const [selectedOption, setSelectedOption] = useState<
    string | PriceFilter | CategoryType | undefined
  >(initialValue);

  const handleApply = useCallback(
    () => onApply(selectedOption),
    [onApply, selectedOption]
  );

  React.useEffect(() => {
    if (initialValue) {
      setSelectedOption(initialValue);
    }
  }, [initialValue]);

  const headerTitle = useMemo<{key: string}>(() => {
    switch (templateType) {
      case 'sortBy':
        return {key: 'SortBy.Tab'};
      case 'voucherType':
        return {key: 'VoucherType.Tab'};
      case 'category':
        return {key: 'Categories.Tab'};
      case 'price':
        return {key: 'Price.Tab'};
      case 'deviceType':
        return {key: 'DeviceType.Tab'};
      case 'brands':
        return {key: 'Brands.Tab'};
      default:
        return {key: ''};
    }
  }, [templateType]);

  const renderTemplateByType = useCallback(() => {
    switch (templateType) {
      case 'sortBy':
        return (
          <SortBy
            value={selectedOption as string}
            handleOnChange={setSelectedOption}
          />
        );
      case 'voucherType':
        return (
          <VoucherType
            handleOnChange={setSelectedOption}
            value={selectedOption as string}
            selectedCategoryId={selectedCategoryId}
          />
        );
      case 'category':
        return (
          <Categories
            handleOnChange={setSelectedOption}
            value={selectedOption as CategoryType}
            isPhysicalProduct={isPhysicalProduct}
          />
        );
      case 'price':
        return (
          <Price
            handleOnChange={setSelectedOption}
            value={selectedOption as PriceFilter}
            initialValue={initialValue as PriceFilter}
          />
        );
      case 'deviceType':
        return (
          <DeviceType
            handleOnChange={setSelectedOption}
            value={selectedOption as string}
            selectedCategoryId={selectedCategoryId}
            initialValue={initialValue as string}
          />
        );
      case 'brands':
        return (
          <Brands
            handleOnChange={setSelectedOption}
            value={selectedOption as string}
            selectedCategoryId={selectedCategoryId}
            initialValue={initialValue as string}
          />
        );
    }
  }, [
    initialValue,
    isPhysicalProduct,
    selectedCategoryId,
    selectedOption,
    templateType,
  ]);
  const footerComponent = useMemo(() => {
    return (
      <View style={viewStyle.footerContainer}>
        <Button
          label={{key: 'Close.Button'}}
          onPress={onClose}
          type={BUTTON_TYPES.SECONDARY_DEFAULT}
          appearance={BUTTON_APPEARANCE.MEDIUM}
          style={viewStyle.secondaryButton}
        />

        <Button
          label={{key: 'Apply.Button'}}
          onPress={handleApply}
          disabled={!selectedOption}
          type={BUTTON_TYPES.PRIMARY_DEFAULT}
          appearance={BUTTON_APPEARANCE.MEDIUM}
          style={viewStyle.primaryButton}
        />
      </View>
    );
  }, [viewStyle, onClose, handleApply, selectedOption]);
  return (
    <View style={viewStyle.container}>
      <Text label={headerTitle} textSize="XXL" />
      <PageSpace size={16} />
      <ScrollContainer style={{flex: 1}}>
        {renderTemplateByType()}
      </ScrollContainer>
      {footerComponent}
    </View>
  );
};

export default FilterTemplate;
