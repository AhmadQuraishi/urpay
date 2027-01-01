import React from 'react';
import EmptyView from 'src/v2/components/molecules/emptyView';
import {RadioGroup, RadioOption} from 'src/v2/components/organisms/radioGroup';
import {AttributeOptionCode} from 'src/v2/features/marketplace/api/marketplace.types';
import api from 'urpay/api';

const Brands = ({
  value,
  selectedCategoryId,
  initialValue,
  handleOnChange,
}: {
  value?: string;
  selectedCategoryId?: string;
  initialValue?: string;
  handleOnChange: (value: string) => void;
}) => {
  const [brands, setBrands] = React.useState<RadioOption[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  const fetchBrandList = React.useCallback(async () => {
    try {
      setIsLoading(true);
      const brandsResponse = await api.API_Calls.Store.getAttributeOptions({
        attributeCode: AttributeOptionCode.Brand,
        categoriesIds: selectedCategoryId ?? '',
      });
      setBrands(
        brandsResponse?.items.map((item) => ({
          label: item.option_label,
          value: item.option_id,
        }))
      );
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategoryId]);
  React.useEffect(() => {
    fetchBrandList();
  }, [fetchBrandList]);
  if ((!brands?.length || brands?.length === 0) && !isLoading) {
    return <EmptyView titleKey={{key: 'No Brands Found'}} />;
  }
  return (
    <RadioGroup
      options={
        isLoading
          ? [1, 2, 3, 4].map((item) => ({
              label: 'Loading...',
              value: item.toString(),
            }))
          : brands
      }
      value={value ?? initialValue}
      skeleton={isLoading}
      onValueChange={handleOnChange}
      showSelectionBackground={true}
      withRadius
      withBorder
    />
  );
};

export default Brands;
