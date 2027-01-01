import React from 'react';
import {RadioGroup, RadioOption} from 'src/v2/components/organisms/radioGroup';
import {ProductSourceType} from 'src/v2/features/marketplace/api/marketplace.types';
import {getCategories} from 'src/v2/features/marketplace/util';

const VoucherType = ({
  value,
  handleOnChange,
  selectedCategoryId,
  initialValue,
}: {
  value?: string;
  selectedCategoryId?: string;
  initialValue?: string;
  handleOnChange: (value: string) => void;
}) => {
  const [categories, setCategories] = React.useState<RadioOption[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const fetchCategories = React.useCallback(async () => {
    setIsLoading(true);
    const utilCategories = await getCategories({
      mainMenu: false,
      productSourceType: ProductSourceType.Digital,
      selectedCategoryId,
    });
    setIsLoading(false);
    setCategories(
      utilCategories.map((category) => ({
        label: category.name,
        value: category.id,
      }))
    );
  }, [selectedCategoryId]);
  React.useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return (
    <RadioGroup
      options={
        isLoading
          ? [1, 2, 3, 4].map((item) => ({
              label: 'Loading...',
              value: item.toString(),
            }))
          : categories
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

export default VoucherType;
