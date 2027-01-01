import React from 'react';
import {RadioGroup, RadioOption} from 'src/v2/components/organisms/radioGroup';
import {getCategories} from 'src/v2/features/marketplace/util';

export type CategoryType = RadioOption & {
  isVirtual: boolean;
};
const Categories = ({
  value,
  handleOnChange,
  isPhysicalProduct,
}: {
  value?: CategoryType;
  isPhysicalProduct: boolean | undefined;
  handleOnChange: (value: CategoryType) => void;
}) => {
  const [categories, setCategories] = React.useState<CategoryType[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const fetchCategories = React.useCallback(async () => {
    setIsLoading(true);
    let utilCategories = await getCategories({
      mainMenu: true,
    });
    utilCategories = utilCategories.map((category) => ({
      label: category.name,
      value: category.id,
      isVirtual: category.isVirtual,
    }));

    if (isPhysicalProduct !== undefined) {
      utilCategories = utilCategories.filter(
        (category) => category.isVirtual === !isPhysicalProduct
      );
    }
    setCategories(utilCategories);
    setIsLoading(false);
  }, []);
  React.useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const onChange = React.useCallback(
    (val: string) => {
      const selectedCategory: CategoryType = categories?.find(
        (category) => category.value === val
      ) as CategoryType;
      handleOnChange(selectedCategory);
    },
    [categories, handleOnChange]
  );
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
      value={value?.value}
      skeleton={isLoading}
      onValueChange={onChange}
      showSelectionBackground={true}
      withRadius
      withBorder
    />
  );
};

export default Categories;
